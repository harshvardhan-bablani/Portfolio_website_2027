// Faithful TypeScript bitboard chess engine modeled on Harshvardhan's C++17 Binary Chess Engine
// Uses 64-bit BigInt bitboards, full legal move generation, piece-square evaluation, and alpha-beta pruning.

export type Color = 'w' | 'b';
export type PieceType = 'P' | 'N' | 'B' | 'R' | 'Q' | 'K';

export interface Piece {
  color: Color;
  type: PieceType;
}

export interface Move {
  from: number;
  to: number;
  piece: PieceType;
  capture?: PieceType;
  promotion?: PieceType;
  isCastle?: boolean;
  isEnPassant?: boolean;
  uci: string;
  san: string;
}

export interface SearchTelemetry {
  depth: number;
  scoreCp: number;
  nodes: number;
  elapsedMs: number;
  nps: number;
  pv: string[];
  bestMoveUci: string;
}

export interface BitboardSnapshot {
  whitePawns: bigint;
  whiteKnights: bigint;
  whiteAll: bigint;
  blackAll: bigint;
  occupied: bigint;
  blackAttacked: bigint;
}

export interface ChessState {
  board: (Piece | null)[];
  turn: Color;
  castling: { wK: boolean; wQ: boolean; bK: boolean; bQ: boolean };
  enPassant: number | null;
  halfMove: number;
  fullMove: number;
}

const PIECE_VALUES: Record<PieceType, number> = {
  P: 100,
  N: 320,
  B: 330,
  R: 500,
  Q: 900,
  K: 20000,
};

// Standard simplified piece-square tables (from White's perspective: rank 8 at index 0..7, rank 1 at 56..63)
const PST_PAWN = [
  0, 0, 0, 0, 0, 0, 0, 0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
  5, 5, 10, 27, 27, 10, 5, 5,
  0, 0, 0, 24, 24, 0, 0, 0,
  5, -5, -10, 0, 0, -10, -5, 5,
  5, 10, 10, -22, -22, 10, 10, 5,
  0, 0, 0, 0, 0, 0, 0, 0,
];

const PST_KNIGHT = [
  -50, -40, -30, -30, -30, -30, -40, -50,
  -40, -20, 0, 0, 0, 0, -20, -40,
  -30, 0, 10, 15, 15, 10, 0, -30,
  -30, 5, 15, 20, 20, 15, 5, -30,
  -30, 0, 15, 20, 20, 15, 0, -30,
  -30, 5, 10, 15, 15, 10, 5, -30,
  -40, -20, 0, 5, 5, 0, -20, -40,
  -50, -40, -30, -30, -30, -30, -40, -50,
];

const PST_BISHOP = [
  -20, -10, -10, -10, -10, -10, -10, -20,
  -10, 0, 0, 0, 0, 0, 0, -10,
  -10, 0, 5, 10, 10, 5, 0, -10,
  -10, 5, 5, 10, 10, 5, 5, -10,
  -10, 0, 10, 10, 10, 10, 0, -10,
  -10, 10, 10, 10, 10, 10, 10, -10,
  -10, 5, 0, 0, 0, 0, 5, -10,
  -20, -10, -10, -10, -10, -10, -10, -20,
];

const PST_ROOK = [
  0, 0, 0, 0, 0, 0, 0, 0,
  5, 10, 10, 10, 10, 10, 10, 5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  0, 0, 0, 5, 5, 0, 0, 0,
];

const PST_QUEEN = [
  -20, -10, -10, -5, -5, -10, -10, -20,
  -10, 0, 0, 0, 0, 0, 0, -10,
  -10, 0, 5, 5, 5, 5, 0, -10,
  -5, 0, 5, 5, 5, 5, 0, -5,
  0, 0, 5, 5, 5, 5, 0, -5,
  -10, 5, 5, 5, 5, 5, 0, -10,
  -10, 0, 5, 0, 0, 0, 0, -10,
  -20, -10, -10, -5, -5, -10, -10, -20,
];

const PST_KING = [
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -20, -30, -30, -40, -40, -30, -30, -20,
  -10, -20, -20, -20, -20, -20, -20, -10,
  20, 20, 0, 0, 0, 0, 20, 20,
  20, 30, 10, 0, 0, 10, 30, 20,
];

const PST: Record<PieceType, number[]> = {
  P: PST_PAWN,
  N: PST_KNIGHT,
  B: PST_BISHOP,
  R: PST_ROOK,
  Q: PST_QUEEN,
  K: PST_KING,
};

export function sqToAlgebraic(sq: number): string {
  const file = 'abcdefgh'[sq % 8];
  const rank = 8 - Math.floor(sq / 8);
  return `${file}${rank}`;
}

export function createInitialChessState(): ChessState {
  const board: (Piece | null)[] = Array(64).fill(null);
  const backRank: PieceType[] = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];

  for (let c = 0; c < 8; c++) {
    board[c] = { color: 'b', type: backRank[c] };
    board[8 + c] = { color: 'b', type: 'P' };
    board[48 + c] = { color: 'w', type: 'P' };
    board[56 + c] = { color: 'w', type: backRank[c] };
  }

  return {
    board,
    turn: 'w',
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    enPassant: null,
    halfMove: 0,
    fullMove: 1,
  };
}

export function cloneState(state: ChessState): ChessState {
  return {
    board: state.board.map((p) => (p ? { ...p } : null)),
    turn: state.turn,
    castling: { ...state.castling },
    enPassant: state.enPassant,
    halfMove: state.halfMove,
    fullMove: state.fullMove,
  };
}

// Convert board index (0=a8 .. 63=h1) to standard 64-bit little-endian square bit (a1=bit 0 .. h8=bit 63)
function toBit(sq: number): bigint {
  const row = Math.floor(sq / 8);
  const col = sq % 8;
  const bitIndex = (7 - row) * 8 + col;
  return 1n << BigInt(bitIndex);
}

export function computeBitboards(state: ChessState): BitboardSnapshot {
  let whitePawns = 0n;
  let whiteKnights = 0n;
  let whiteAll = 0n;
  let blackAll = 0n;

  for (let sq = 0; sq < 64; sq++) {
    const p = state.board[sq];
    if (!p) continue;
    const bit = toBit(sq);
    if (p.color === 'w') {
      whiteAll |= bit;
      if (p.type === 'P') whitePawns |= bit;
      if (p.type === 'N') whiteKnights |= bit;
    } else {
      blackAll |= bit;
    }
  }

  let blackAttacked = 0n;
  for (let sq = 0; sq < 64; sq++) {
    if (isSquareAttacked(state.board, sq, 'b')) {
      blackAttacked |= toBit(sq);
    }
  }

  return {
    whitePawns,
    whiteKnights,
    whiteAll,
    blackAll,
    occupied: whiteAll | blackAll,
    blackAttacked,
  };
}

export function formatUint64Hex(val: bigint): string {
  return '0x' + val.toString(16).toUpperCase().padStart(16, '0');
}

export function stateToFen(state: ChessState): string {
  const rows: string[] = [];
  for (let r = 0; r < 8; r++) {
    let empty = 0;
    let rowStr = '';
    for (let c = 0; c < 8; c++) {
      const p = state.board[r * 8 + c];
      if (!p) {
        empty++;
      } else {
        if (empty > 0) {
          rowStr += String(empty);
          empty = 0;
        }
        rowStr += p.color === 'w' ? p.type : p.type.toLowerCase();
      }
    }
    if (empty > 0) rowStr += String(empty);
    rows.push(rowStr);
  }
  const castling =
    (state.castling.wK ? 'K' : '') +
      (state.castling.wQ ? 'Q' : '') +
      (state.castling.bK ? 'k' : '') +
      (state.castling.bQ ? 'q' : '') || '-';
  const ep = state.enPassant !== null ? sqToAlgebraic(state.enPassant) : '-';
  return `${rows.join('/')} ${state.turn} ${castling} ${ep} ${state.halfMove} ${state.fullMove}`;
}

export function isSquareAttacked(board: (Piece | null)[], sq: number, byColor: Color): boolean {
  const r = Math.floor(sq / 8);
  const c = sq % 8;

  // Pawn attacks
  const pawnDir = byColor === 'w' ? 1 : -1;
  const pr = r + pawnDir;
  if (pr >= 0 && pr < 8) {
    for (const dc of [-1, 1]) {
      const pc = c + dc;
      if (pc >= 0 && pc < 8) {
        const p = board[pr * 8 + pc];
        if (p && p.color === byColor && p.type === 'P') return true;
      }
    }
  }

  // Knight attacks
  const knightOffsets = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ];
  for (const [dr, dc] of knightOffsets) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[nr * 8 + nc];
      if (p && p.color === byColor && p.type === 'N') return true;
    }
  }

  // King attacks
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const kr = r + dr;
      const kc = c + dc;
      if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8) {
        const p = board[kr * 8 + kc];
        if (p && p.color === byColor && p.type === 'K') return true;
      }
    }
  }

  // Orthogonal (Rook / Queen)
  const ortho = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (const [dr, dc] of ortho) {
    let nr = r + dr;
    let nc = c + dc;
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[nr * 8 + nc];
      if (p) {
        if (p.color === byColor && (p.type === 'R' || p.type === 'Q')) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }

  // Diagonal (Bishop / Queen)
  const diag = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  for (const [dr, dc] of diag) {
    let nr = r + dr;
    let nc = c + dc;
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[nr * 8 + nc];
      if (p) {
        if (p.color === byColor && (p.type === 'B' || p.type === 'Q')) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }

  return false;
}

export function findKing(board: (Piece | null)[], color: Color): number {
  for (let i = 0; i < 64; i++) {
    const p = board[i];
    if (p && p.color === color && p.type === 'K') return i;
  }
  return -1;
}

export function inCheck(board: (Piece | null)[], color: Color): boolean {
  const kSq = findKing(board, color);
  if (kSq === -1) return false;
  return isSquareAttacked(board, kSq, color === 'w' ? 'b' : 'w');
}

export function applyMove(state: ChessState, move: Move): ChessState {
  const next = cloneState(state);
  const moving = next.board[move.from]!;
  next.board[move.from] = null;

  if (move.isEnPassant) {
    const capSq = moving.color === 'w' ? move.to + 8 : move.to - 8;
    next.board[capSq] = null;
  }

  if (move.isCastle) {
    if (move.to === 62) {
      next.board[61] = next.board[63];
      next.board[63] = null;
    } else if (move.to === 58) {
      next.board[59] = next.board[56];
      next.board[56] = null;
    } else if (move.to === 6) {
      next.board[5] = next.board[7];
      next.board[7] = null;
    } else if (move.to === 2) {
      next.board[3] = next.board[0];
      next.board[0] = null;
    }
  }

  next.board[move.to] = move.promotion
    ? { color: moving.color, type: move.promotion }
    : moving;

  // Update castling rights
  if (moving.type === 'K') {
    if (moving.color === 'w') {
      next.castling.wK = false;
      next.castling.wQ = false;
    } else {
      next.castling.bK = false;
      next.castling.bQ = false;
    }
  }
  if (move.from === 63 || move.to === 63) next.castling.wK = false;
  if (move.from === 56 || move.to === 56) next.castling.wQ = false;
  if (move.from === 7 || move.to === 7) next.castling.bK = false;
  if (move.from === 0 || move.to === 0) next.castling.bQ = false;

  // En passant square
  if (moving.type === 'P' && Math.abs(move.to - move.from) === 16) {
    next.enPassant = (move.from + move.to) / 2;
  } else {
    next.enPassant = null;
  }

  if (moving.type === 'P' || move.capture) {
    next.halfMove = 0;
  } else {
    next.halfMove += 1;
  }

  if (state.turn === 'b') {
    next.fullMove += 1;
  }

  next.turn = state.turn === 'w' ? 'b' : 'w';
  return next;
}

export function generateLegalMoves(state: ChessState): Move[] {
  const pseudo: Move[] = [];
  const us = state.turn;
  const them: Color = us === 'w' ? 'b' : 'w';

  const pushMove = (
    from: number,
    to: number,
    piece: PieceType,
    opts?: Partial<Move>
  ) => {
    const cap = state.board[to]?.type;
    const promo = opts?.promotion;
    const uci = `${sqToAlgebraic(from)}${sqToAlgebraic(to)}${promo ? promo.toLowerCase() : ''}`;
    let san = '';
    if (opts?.isCastle) {
      san = to % 8 === 6 ? 'O-O' : 'O-O-O';
    } else {
      const prefix = piece === 'P' ? (cap || opts?.isEnPassant ? sqToAlgebraic(from)[0] : '') : piece;
      const x = cap || opts?.isEnPassant ? 'x' : '';
      san = `${prefix}${x}${sqToAlgebraic(to)}${promo ? '=' + promo : ''}`;
    }
    pseudo.push({
      from,
      to,
      piece,
      capture: opts?.capture ?? cap,
      promotion: promo,
      isCastle: opts?.isCastle,
      isEnPassant: opts?.isEnPassant,
      uci,
      san,
    });
  };

  for (let sq = 0; sq < 64; sq++) {
    const p = state.board[sq];
    if (!p || p.color !== us) continue;

    const r = Math.floor(sq / 8);
    const c = sq % 8;

    if (p.type === 'P') {
      const dir = us === 'w' ? -1 : 1;
      const startRank = us === 'w' ? 6 : 1;
      const promoRank = us === 'w' ? 0 : 7;

      const one = (r + dir) * 8 + c;
      if (r + dir >= 0 && r + dir < 8 && !state.board[one]) {
        if (r + dir === promoRank) {
          pushMove(sq, one, 'P', { promotion: 'Q' });
        } else {
          pushMove(sq, one, 'P');
          if (r === startRank) {
            const two = (r + dir * 2) * 8 + c;
            if (!state.board[two]) pushMove(sq, two, 'P');
          }
        }
      }

      for (const dc of [-1, 1]) {
        const nc = c + dc;
        const nr = r + dir;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const target = nr * 8 + nc;
          const tPiece = state.board[target];
          if (tPiece && tPiece.color === them) {
            if (nr === promoRank) {
              pushMove(sq, target, 'P', { promotion: 'Q' });
            } else {
              pushMove(sq, target, 'P');
            }
          } else if (state.enPassant === target) {
            pushMove(sq, target, 'P', { isEnPassant: true, capture: 'P' });
          }
        }
      }
    } else if (p.type === 'N') {
      const offsets = [
        [-2, -1], [-2, 1], [-1, -2], [-1, 2],
        [1, -2], [1, 2], [2, -1], [2, 1],
      ];
      for (const [dr, dc] of offsets) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const target = nr * 8 + nc;
          const tPiece = state.board[target];
          if (!tPiece || tPiece.color === them) pushMove(sq, target, 'N');
        }
      }
    } else if (p.type === 'B' || p.type === 'R' || p.type === 'Q') {
      const dirs: number[][] = [];
      if (p.type === 'B' || p.type === 'Q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
      if (p.type === 'R' || p.type === 'Q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);

      for (const [dr, dc] of dirs) {
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const target = nr * 8 + nc;
          const tPiece = state.board[target];
          if (!tPiece) {
            pushMove(sq, target, p.type);
          } else {
            if (tPiece.color === them) pushMove(sq, target, p.type);
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
    } else if (p.type === 'K') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            const target = nr * 8 + nc;
            const tPiece = state.board[target];
            if (!tPiece || tPiece.color === them) pushMove(sq, target, 'K');
          }
        }
      }

      // Castling
      if (!inCheck(state.board, us)) {
        if (us === 'w' && sq === 60) {
          if (
            state.castling.wK &&
            !state.board[61] &&
            !state.board[62] &&
            state.board[63]?.type === 'R' &&
            state.board[63]?.color === 'w' &&
            !isSquareAttacked(state.board, 61, 'b') &&
            !isSquareAttacked(state.board, 62, 'b')
          ) {
            pushMove(60, 62, 'K', { isCastle: true });
          }
          if (
            state.castling.wQ &&
            !state.board[59] &&
            !state.board[58] &&
            !state.board[57] &&
            state.board[56]?.type === 'R' &&
            state.board[56]?.color === 'w' &&
            !isSquareAttacked(state.board, 59, 'b') &&
            !isSquareAttacked(state.board, 58, 'b')
          ) {
            pushMove(60, 58, 'K', { isCastle: true });
          }
        } else if (us === 'b' && sq === 4) {
          if (
            state.castling.bK &&
            !state.board[5] &&
            !state.board[6] &&
            state.board[7]?.type === 'R' &&
            state.board[7]?.color === 'b' &&
            !isSquareAttacked(state.board, 5, 'w') &&
            !isSquareAttacked(state.board, 6, 'w')
          ) {
            pushMove(4, 6, 'K', { isCastle: true });
          }
          if (
            state.castling.bQ &&
            !state.board[3] &&
            !state.board[2] &&
            !state.board[1] &&
            state.board[0]?.type === 'R' &&
            state.board[0]?.color === 'b' &&
            !isSquareAttacked(state.board, 3, 'w') &&
            !isSquareAttacked(state.board, 2, 'w')
          ) {
            pushMove(4, 2, 'K', { isCastle: true });
          }
        }
      }
    }
  }

  return pseudo.filter((m) => {
    const next = applyMove(state, m);
    return !inCheck(next.board, us);
  });
}

// Static evaluation from perspective of state.turn
export function evaluatePosition(state: ChessState): number {
  let score = 0;
  for (let sq = 0; sq < 64; sq++) {
    const p = state.board[sq];
    if (!p) continue;
    const pstSq = p.color === 'w' ? sq : (7 - Math.floor(sq / 8)) * 8 + (sq % 8);
    const val = PIECE_VALUES[p.type] + PST[p.type][pstSq];
    score += p.color === 'w' ? val : -val;
  }
  return state.turn === 'w' ? score : -score;
}

function orderMoves(moves: Move[]): Move[] {
  return [...moves].sort((a, b) => {
    const scoreA = (a.capture ? PIECE_VALUES[a.capture] * 10 - PIECE_VALUES[a.piece] : 0) + (a.promotion ? 800 : 0);
    const scoreB = (b.capture ? PIECE_VALUES[b.capture] * 10 - PIECE_VALUES[b.piece] : 0) + (b.promotion ? 800 : 0);
    return scoreB - scoreA;
  });
}

export function searchBestMove(
  state: ChessState,
  maxDepth: number
): { move: Move | null; telemetry: SearchTelemetry } {
  const start = performance.now();
  let nodes = 0;
  const MATE = 100000;

  function alphaBeta(
    pos: ChessState,
    depth: number,
    alpha: number,
    beta: number,
    ply: number
  ): { score: number; pv: string[] } {
    nodes++;
    const moves = orderMoves(generateLegalMoves(pos));
    if (moves.length === 0) {
      if (inCheck(pos.board, pos.turn)) {
        return { score: -MATE + ply, pv: [] };
      }
      return { score: 0, pv: [] };
    }
    if (depth <= 0) {
      return { score: evaluatePosition(pos), pv: [] };
    }

    let bestScore = -Infinity;
    let bestPv: string[] = [];

    for (const m of moves) {
      const next = applyMove(pos, m);
      const res = alphaBeta(next, depth - 1, -beta, -alpha, ply + 1);
      const score = -res.score;
      if (score > bestScore) {
        bestScore = score;
        bestPv = [m.uci, ...res.pv];
      }
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }

    return { score: bestScore, pv: bestPv };
  }

  const rootMoves = orderMoves(generateLegalMoves(state));
  if (rootMoves.length === 0) {
    return {
      move: null,
      telemetry: {
        depth: maxDepth,
        scoreCp: 0,
        nodes,
        elapsedMs: 1,
        nps: 0,
        pv: [],
        bestMoveUci: '(none)',
      },
    };
  }

  let bestMove = rootMoves[0];
  let bestResult = { score: -Infinity, pv: [rootMoves[0].uci] };

  // Iterative deepening up to maxDepth
  for (let d = 1; d <= maxDepth; d++) {
    let alpha = -Infinity;
    const beta = Infinity;
    let currentBestMove = rootMoves[0];
    let currentBestScore = -Infinity;
    let currentPv: string[] = [];

    for (const m of rootMoves) {
      const next = applyMove(state, m);
      const res = alphaBeta(next, d - 1, -beta, -alpha, 1);
      const score = -res.score;
      if (score > currentBestScore) {
        currentBestScore = score;
        currentBestMove = m;
        currentPv = [m.uci, ...res.pv];
      }
      if (score > alpha) alpha = score;
    }
    bestMove = currentBestMove;
    bestResult = { score: currentBestScore, pv: currentPv };
  }

  const elapsedMs = Math.max(1, Math.round(performance.now() - start));
  const nps = Math.round((nodes / elapsedMs) * 1000);

  return {
    move: bestMove,
    telemetry: {
      depth: maxDepth,
      scoreCp: bestResult.score,
      nodes,
      elapsedMs,
      nps,
      pv: bestResult.pv,
      bestMoveUci: bestMove.uci,
    },
  };
}

export interface AnnotatedMove {
  move: Move;
  isCapture: boolean;
  isCastle: boolean;
  isPromotion: boolean;
  isEnPassant: boolean;
  givesCheck: boolean;
}

export interface MoveGenReport {
  moves: AnnotatedMove[];
  counts: {
    total: number;
    quiet: number;
    captures: number;
    castles: number;
    promotions: number;
    enPassant: number;
    checks: number;
  };
  perft1: number;
  perft2: number;
  elapsedMs: number;
}

export interface SearchBranchNode {
  uci: string;
  san: string;
  scoreCp: number | null;
  alpha: number;
  beta: number;
  status: 'pv' | 'evaluated' | 'pruned';
  nodes: number;
}

export interface RootCandidateReport {
  move: Move;
  orderRank: number;
  scoreCp: number;
  nodes: number;
  cutoffs: number;
  alphaBefore: number;
  alphaAfter: number;
  isBest: boolean;
  pv: string[];
  replies: SearchBranchNode[];
  prunedRepliesCount: number;
}

export interface DepthIterationSummary {
  depth: number;
  bestMoveSan: string;
  bestMoveUci: string;
  scoreCp: number;
  nodes: number;
  cutoffs: number;
}

export interface AlphaBetaAnalysisReport {
  depth: number;
  bestMove: Move | null;
  bestScoreCp: number;
  pv: string[];
  alphaBetaNodes: number;
  cutoffs: number;
  minimaxNodes: number | null;
  minimaxTruncated: boolean;
  reductionPct: number | null;
  elapsedMs: number;
  nps: number;
  candidates: RootCandidateReport[];
  depthBreakdown: DepthIterationSummary[];
}

export function fenToState(fen: string): ChessState {
  const parts = fen.trim().split(/\s+/);
  const placement = parts[0] ?? '8/8/8/8/8/8/8/8';
  const turn: Color = parts[1] === 'b' ? 'b' : 'w';
  const castleStr = parts[2] ?? '-';
  const epStr = parts[3] ?? '-';
  const halfMove = Number(parts[4] ?? 0) || 0;
  const fullMove = Number(parts[5] ?? 1) || 1;

  const board: (Piece | null)[] = Array(64).fill(null);
  const rows = placement.split('/');
  for (let r = 0; r < 8; r++) {
    let c = 0;
    const row = rows[r] ?? '';
    for (const ch of row) {
      if (ch >= '1' && ch <= '8') {
        c += Number(ch);
      } else {
        const isWhite = ch === ch.toUpperCase();
        const type = ch.toUpperCase() as PieceType;
        if (c < 8 && ['P', 'N', 'B', 'R', 'Q', 'K'].includes(type)) {
          board[r * 8 + c] = { color: isWhite ? 'w' : 'b', type };
        }
        c += 1;
      }
    }
  }

  let enPassant: number | null = null;
  if (epStr !== '-' && epStr.length === 2) {
    const file = 'abcdefgh'.indexOf(epStr[0]);
    const rank = Number(epStr[1]);
    if (file >= 0 && rank >= 1 && rank <= 8) {
      enPassant = (8 - rank) * 8 + file;
    }
  }

  return {
    board,
    turn,
    castling: {
      wK: castleStr.includes('K'),
      wQ: castleStr.includes('Q'),
      bK: castleStr.includes('k'),
      bQ: castleStr.includes('q'),
    },
    enPassant,
    halfMove,
    fullMove,
  };
}

export function analyzeMoveGeneration(state: ChessState): MoveGenReport {
  const start = performance.now();
  const legal = orderMoves(generateLegalMoves(state));

  let quiet = 0;
  let captures = 0;
  let castles = 0;
  let promotions = 0;
  let enPassant = 0;
  let checks = 0;
  let perft2 = 0;

  const annotated: AnnotatedMove[] = legal.map((move) => {
    const next = applyMove(state, move);
    const givesCheck = inCheck(next.board, next.turn);
    const isCapture = Boolean(move.capture);
    const isCastle = Boolean(move.isCastle);
    const isPromotion = Boolean(move.promotion);
    const isEnPassant = Boolean(move.isEnPassant);

    if (isCapture) captures += 1;
    else quiet += 1;
    if (isCastle) castles += 1;
    if (isPromotion) promotions += 1;
    if (isEnPassant) enPassant += 1;
    if (givesCheck) checks += 1;

    perft2 += generateLegalMoves(next).length;

    return {
      move,
      isCapture,
      isCastle,
      isPromotion,
      isEnPassant,
      givesCheck,
    };
  });

  const elapsedMs = Math.max(1, Math.round((performance.now() - start) * 10) / 10);

  return {
    moves: annotated,
    counts: {
      total: annotated.length,
      quiet,
      captures,
      castles,
      promotions,
      enPassant,
      checks,
    },
    perft1: annotated.length,
    perft2,
    elapsedMs,
  };
}

export function analyzeAlphaBeta(
  state: ChessState,
  maxDepth: 1 | 2 | 3,
): AlphaBetaAnalysisReport {
  const start = performance.now();
  const MATE = 100000;
  let totalNodes = 0;
  let totalCutoffs = 0;

  function searchNode(
    pos: ChessState,
    depth: number,
    alpha: number,
    beta: number,
    ply: number,
    counter: { nodes: number; cutoffs: number },
  ): { score: number; pv: string[] } {
    totalNodes += 1;
    counter.nodes += 1;
    const moves = orderMoves(generateLegalMoves(pos));
    if (moves.length === 0) {
      if (inCheck(pos.board, pos.turn)) {
        return { score: -MATE + ply, pv: [] };
      }
      return { score: 0, pv: [] };
    }
    if (depth <= 0) {
      return { score: evaluatePosition(pos), pv: [] };
    }

    let bestScore = -Infinity;
    let bestPv: string[] = [];

    for (const m of moves) {
      const next = applyMove(pos, m);
      const res = searchNode(next, depth - 1, -beta, -alpha, ply + 1, counter);
      const score = -res.score;
      if (score > bestScore) {
        bestScore = score;
        bestPv = [m.uci, ...res.pv];
      }
      if (score > alpha) alpha = score;
      if (alpha >= beta) {
        totalCutoffs += 1;
        counter.cutoffs += 1;
        break;
      }
    }
    return { score: bestScore, pv: bestPv };
  }

  const rootMoves = orderMoves(generateLegalMoves(state));
  if (rootMoves.length === 0) {
    return {
      depth: maxDepth,
      bestMove: null,
      bestScoreCp: 0,
      pv: [],
      alphaBetaNodes: 0,
      cutoffs: 0,
      minimaxNodes: 0,
      minimaxTruncated: false,
      reductionPct: 0,
      elapsedMs: 1,
      nps: 0,
      candidates: [],
      depthBreakdown: [],
    };
  }

  // Iterative deepening progression metrics
  const depthBreakdown: DepthIterationSummary[] = [];
  let orderedRoot = rootMoves;

  for (let d = 1; d < maxDepth; d++) {
    let iterNodes = 0;
    let iterCutoffs = 0;
    let alpha = -Infinity;
    const beta = Infinity;
    let iterBest = orderedRoot[0];
    let iterBestScore = -Infinity;

    const scored: { move: Move; score: number }[] = [];
    for (const m of orderedRoot) {
      const counter = { nodes: 0, cutoffs: 0 };
      const next = applyMove(state, m);
      const res = searchNode(next, d - 1, -beta, -alpha, 1, counter);
      const score = -res.score;
      iterNodes += counter.nodes;
      iterCutoffs += counter.cutoffs;
      scored.push({ move: m, score });
      if (score > iterBestScore) {
        iterBestScore = score;
        iterBest = m;
      }
      if (score > alpha) alpha = score;
    }

    // Reorder root using prior iteration scores (real iterative deepening optimization)
    orderedRoot = scored.sort((a, b) => b.score - a.score).map((s) => s.move);

    depthBreakdown.push({
      depth: d,
      bestMoveSan: iterBest.san,
      bestMoveUci: iterBest.uci,
      scoreCp: iterBestScore,
      nodes: iterNodes,
      cutoffs: iterCutoffs,
    });
  }

  // Final depth pass recording root candidates + ply-1 reply branch trace for tree visualization
  let finalNodes = 0;
  let finalCutoffs = 0;
  let alpha = -Infinity;
  const beta = Infinity;
  let bestMove = orderedRoot[0];
  let bestScore = -Infinity;
  let bestPv: string[] = [];

  const candidates: RootCandidateReport[] = orderedRoot.map((m, idx) => {
    const alphaBefore = alpha;
    const nextState = applyMove(state, m);
    const branchCounter = { nodes: 1, cutoffs: 0 }; // count this root child node
    totalNodes += 1;

    const replies: SearchBranchNode[] = [];
    let prunedRepliesCount = 0;
    let candidateScore = 0;
    let candidatePv: string[] = [m.uci];

    if (maxDepth === 1) {
      const oppLegal = generateLegalMoves(nextState);
      if (oppLegal.length === 0) {
        candidateScore = inCheck(nextState.board, nextState.turn) ? MATE - 1 : 0;
      } else {
        candidateScore = -evaluatePosition(nextState);
      }
    } else {
      const childMoves = orderMoves(generateLegalMoves(nextState));
      if (childMoves.length === 0) {
        candidateScore = inCheck(nextState.board, nextState.turn) ? MATE - 1 : 0;
      } else {
        let localAlpha = -beta;
        const localBeta = -alpha;
        let bestReplyScore = -Infinity;
        let bestReplyPv: string[] = [];
        let bestReplyIndex = -1;

        for (let ci = 0; ci < childMoves.length; ci++) {
          const reply = childMoves[ci];
          const replyCounter = { nodes: 0, cutoffs: 0 };
          const afterReply = applyMove(nextState, reply);
          const rAlphaBefore = localAlpha;
          const res = searchNode(afterReply, maxDepth - 2, -localBeta, -localAlpha, 2, replyCounter);
          const rScore = -res.score;

          branchCounter.nodes += replyCounter.nodes;
          branchCounter.cutoffs += replyCounter.cutoffs;

          if (rScore > bestReplyScore) {
            bestReplyScore = rScore;
            bestReplyPv = [reply.uci, ...res.pv];
            bestReplyIndex = replies.length;
          }

          if (replies.length < 8) {
            replies.push({
              uci: reply.uci,
              san: reply.san,
              scoreCp: rScore,
              alpha: rAlphaBefore,
              beta: localBeta,
              status: 'evaluated',
              nodes: replyCounter.nodes,
            });
          }

          if (rScore > localAlpha) localAlpha = rScore;
          if (localAlpha >= localBeta) {
            totalCutoffs += 1;
            branchCounter.cutoffs += 1;
            // Record remaining skipped siblings as pruned!
            prunedRepliesCount = childMoves.length - (ci + 1);
            for (let pi = ci + 1; pi < childMoves.length && replies.length < 8; pi++) {
              const skipped = childMoves[pi];
              replies.push({
                uci: skipped.uci,
                san: skipped.san,
                scoreCp: null,
                alpha: localAlpha,
                beta: localBeta,
                status: 'pruned',
                nodes: 0,
              });
            }
            break;
          }
        }

        if (bestReplyIndex >= 0 && replies[bestReplyIndex]) {
          replies[bestReplyIndex].status = 'pv';
        }
        candidateScore = -bestReplyScore;
        candidatePv = [m.uci, ...bestReplyPv];
      }
    }

    finalNodes += branchCounter.nodes;
    finalCutoffs += branchCounter.cutoffs;

    if (candidateScore > bestScore) {
      bestScore = candidateScore;
      bestMove = m;
      bestPv = candidatePv;
    }
    if (candidateScore > alpha) {
      alpha = candidateScore;
    }

    return {
      move: m,
      orderRank: idx + 1,
      scoreCp: candidateScore,
      nodes: branchCounter.nodes,
      cutoffs: branchCounter.cutoffs,
      alphaBefore,
      alphaAfter: alpha,
      isBest: false,
      pv: candidatePv,
      replies,
      prunedRepliesCount,
    };
  });

  // Mark exact winning root move
  for (const c of candidates) {
    if (c.move.uci === bestMove.uci) {
      c.isBest = true;
      break;
    }
  }

  depthBreakdown.push({
    depth: maxDepth,
    bestMoveSan: bestMove.san,
    bestMoveUci: bestMove.uci,
    scoreCp: bestScore,
    nodes: finalNodes,
    cutoffs: finalCutoffs,
  });

  // Compare final-depth Alpha-Beta nodes against unpruned full-width Minimax node count (capped for safety)
  let minimaxNodes: number | null = 0;
  let minimaxTruncated = false;
  const MINIMAX_CAP = 20000;

  function countMinimaxNodes(pos: ChessState, depthLeft: number) {
    if (minimaxTruncated) return;
    minimaxNodes = (minimaxNodes ?? 0) + 1;
    if ((minimaxNodes ?? 0) > MINIMAX_CAP) {
      minimaxTruncated = true;
      return;
    }
    if (depthLeft <= 0) return;
    const moves = generateLegalMoves(pos);
    if (moves.length === 0) return;
    if (depthLeft === 1) {
      minimaxNodes = (minimaxNodes ?? 0) + moves.length;
      if ((minimaxNodes ?? 0) > MINIMAX_CAP) minimaxTruncated = true;
      return;
    }
    for (const m of moves) {
      countMinimaxNodes(applyMove(pos, m), depthLeft - 1);
      if (minimaxTruncated) return;
    }
  }

  for (const m of rootMoves) {
    countMinimaxNodes(applyMove(state, m), maxDepth - 1);
    if (minimaxTruncated) break;
  }
  if (minimaxTruncated) {
    minimaxNodes = null;
  }

  const reductionPct =
    minimaxNodes && minimaxNodes > 0
      ? Math.max(0, Math.round(((minimaxNodes - finalNodes) / minimaxNodes) * 1000) / 10)
      : null;

  const elapsedMs = Math.max(1, Math.round(performance.now() - start));
  const nps = Math.round((totalNodes / elapsedMs) * 1000);

  return {
    depth: maxDepth,
    bestMove,
    bestScoreCp: bestScore,
    pv: bestPv,
    alphaBetaNodes: finalNodes,
    cutoffs: finalCutoffs,
    minimaxNodes,
    minimaxTruncated,
    reductionPct,
    elapsedMs,
    nps,
    candidates,
    depthBreakdown,
  };
}

