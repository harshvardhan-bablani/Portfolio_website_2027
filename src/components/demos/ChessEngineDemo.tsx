import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import {
  applyMove,
  ChessState,
  evaluatePosition,
  fenToState,
  generateLegalMoves,
  inCheck,
  Move,
  Piece,
  sqToAlgebraic,
} from '../../demos/chessEngine';

interface PresetPosition {
  id: string;
  label: string;
  fen: string;
}

const PRESET_POSITIONS: PresetPosition[] = [
  {
    id: 'tactical',
    label: 'Tactical Fork',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
  },
  {
    id: 'startpos',
    label: 'Startpos',
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  },
  {
    id: 'kiwipete',
    label: 'Kiwipete',
    fen: 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',
  },
  {
    id: 'endgame',
    label: 'Promotion',
    fen: '8/P4k2/8/8/8/8/4K2p/8 w - - 0 1',
  },
];

const PIECE_UNICODE: Record<string, string> = {
  wK: '♔',
  wQ: '♕',
  wR: '♖',
  wB: '♗',
  wN: '♘',
  wP: '♙',
  bK: '♚',
  bQ: '♛',
  bR: '♜',
  bB: '♝',
  bN: '♞',
  bP: '♟',
};

const PIECE_VALUES: Record<string, number> = {
  P: 100,
  N: 320,
  B: 330,
  R: 500,
  Q: 900,
  K: 20000,
};

type TraceKind = 'init' | 'root' | 'eval' | 'alpha' | 'cutoff' | 'best' | 'done';

interface TraceStep {
  step: number;
  kind: TraceKind;
  board: (Piece | null)[];
  rootIndex: number;
  rootMove: Move | null;
  activeMove: Move | null;
  alpha: number;
  beta: number;
  evalCp: number | null;
  bestMove: Move | null;
  bestScoreCp: number;
  nodesVisited: number;
  cutoffs: number;
  prunedCount: number;
  message: string;
}

interface SimulationTrace {
  steps: TraceStep[];
  rootMoves: Move[];
  totalNodes: number;
  totalCutoffs: number;
  totalPruned: number;
  minimaxNodes: number;
  bestMove: Move | null;
  bestScoreCp: number;
}

function orderMovesMvvLva(moves: Move[]): Move[] {
  return [...moves].sort((a, b) => {
    const scoreA =
      (a.capture ? PIECE_VALUES[a.capture] * 10 - PIECE_VALUES[a.piece] : 0) +
      (a.promotion ? 800 : 0);
    const scoreB =
      (b.capture ? PIECE_VALUES[b.capture] * 10 - PIECE_VALUES[b.piece] : 0) +
      (b.promotion ? 800 : 0);
    return scoreB - scoreA;
  });
}

function formatScore(val: number | null): string {
  if (val === null) return '—';
  if (!Number.isFinite(val)) return val < 0 ? '-∞' : '+∞';
  if (Math.abs(val) > 90000) return val > 0 ? '+M' : '-M';
  const pawns = val / 100;
  return pawns >= 0 ? `+${pawns.toFixed(2)}` : pawns.toFixed(2);
}

function buildSearchTrace(initial: ChessState): SimulationTrace {
  const MATE = 100000;
  const rootMoves = orderMovesMvvLva(generateLegalMoves(initial));
  const steps: TraceStep[] = [];

  let alpha = -Infinity;
  const beta = Infinity;
  let bestMove: Move | null = rootMoves[0] ?? null;
  let bestScore = -Infinity;
  let nodesVisited = 0;
  let cutoffs = 0;
  let prunedCount = 0;
  let minimaxNodes = 0;

  steps.push({
    step: 0,
    kind: 'init',
    board: initial.board,
    rootIndex: -1,
    rootMove: null,
    activeMove: null,
    alpha: -Infinity,
    beta: Infinity,
    evalCp: null,
    bestMove: null,
    bestScoreCp: -Infinity,
    nodesVisited: 0,
    cutoffs: 0,
    prunedCount: 0,
    message: `Generated ${rootMoves.length} legal root moves (MVV-LVA ordered). Ready to search.`,
  });

  rootMoves.forEach((rootMove, rIdx) => {
    const afterRoot = applyMove(initial, rootMove);
    const oppMoves = orderMovesMvvLva(generateLegalMoves(afterRoot));
    minimaxNodes += 1 + oppMoves.length;

    nodesVisited += 1;
    steps.push({
      step: steps.length,
      kind: 'root',
      board: afterRoot.board,
      rootIndex: rIdx,
      rootMove,
      activeMove: rootMove,
      alpha,
      beta,
      evalCp: null,
      bestMove,
      bestScoreCp: bestScore,
      nodesVisited,
      cutoffs,
      prunedCount,
      message: `Root #${rIdx + 1}: Try ${rootMove.san} (${oppMoves.length} opponent replies)`,
    });

    if (oppMoves.length === 0) {
      const terminalScore = inCheck(afterRoot.board, afterRoot.turn) ? MATE - 1 : 0;
      if (terminalScore > bestScore) {
        bestScore = terminalScore;
        bestMove = rootMove;
        alpha = terminalScore;
        steps.push({
          step: steps.length,
          kind: 'best',
          board: afterRoot.board,
          rootIndex: rIdx,
          rootMove,
          activeMove: rootMove,
          alpha,
          beta,
          evalCp: terminalScore,
          bestMove,
          bestScoreCp: bestScore,
          nodesVisited,
          cutoffs,
          prunedCount,
          message: `CHECKMATE! ${rootMove.san} scores ${formatScore(terminalScore)}`,
        });
      }
      return;
    }

    let localAlpha = -beta;
    const localBeta = -alpha;
    let bestReplyScore = -Infinity;
    let shownEvals = 0;

    for (let ci = 0; ci < oppMoves.length; ci++) {
      const reply = oppMoves[ci];
      const afterReply = applyMove(afterRoot, reply);
      const replyLeafScore = -evaluatePosition(afterReply); // negamax score from opponent POV
      nodesVisited += 1;

      if (replyLeafScore > bestReplyScore) {
        bestReplyScore = replyLeafScore;
      }

      const willCutoff = Math.max(localAlpha, replyLeafScore) >= localBeta;

      // Record first 3 replies or cutoff-triggering reply to keep playback crisp & watchable
      if (shownEvals < 3 || willCutoff || ci === oppMoves.length - 1) {
        shownEvals += 1;
        steps.push({
          step: steps.length,
          kind: 'eval',
          board: afterReply.board,
          rootIndex: rIdx,
          rootMove,
          activeMove: reply,
          alpha: -localBeta,
          beta: -localAlpha,
          evalCp: -replyLeafScore,
          bestMove,
          bestScoreCp: bestScore,
          nodesVisited,
          cutoffs,
          prunedCount,
          message: `${rootMove.san} → ${reply.san}: static eval ${formatScore(-replyLeafScore)}`,
        });
      }

      if (replyLeafScore > localAlpha) {
        localAlpha = replyLeafScore;
      }

      if (localAlpha >= localBeta) {
        const skipped = oppMoves.length - (ci + 1);
        cutoffs += 1;
        prunedCount += skipped;
        steps.push({
          step: steps.length,
          kind: 'cutoff',
          board: afterReply.board,
          rootIndex: rIdx,
          rootMove,
          activeMove: reply,
          alpha,
          beta: -replyLeafScore,
          evalCp: -replyLeafScore,
          bestMove,
          bestScoreCp: bestScore,
          nodesVisited,
          cutoffs,
          prunedCount,
          message: `β-CUTOFF after ${reply.san}! Skipped ${skipped} remaining ${
            skipped === 1 ? 'reply' : 'replies'
          } (α ≥ β)`,
        });
        break;
      }
    }

    const rootScore = -bestReplyScore;
    if (rootScore > bestScore) {
      bestScore = rootScore;
      bestMove = rootMove;
      alpha = rootScore;
      steps.push({
        step: steps.length,
        kind: 'best',
        board: afterRoot.board,
        rootIndex: rIdx,
        rootMove,
        activeMove: rootMove,
        alpha,
        beta,
        evalCp: rootScore,
        bestMove,
        bestScoreCp: bestScore,
        nodesVisited,
        cutoffs,
        prunedCount,
        message: `New PV best! ${rootMove.san} raises α → ${formatScore(alpha)}`,
      });
    }
  });

  steps.push({
    step: steps.length,
    kind: 'done',
    board: bestMove ? applyMove(initial, bestMove).board : initial.board,
    rootIndex: rootMoves.length - 1,
    rootMove: bestMove,
    activeMove: bestMove,
    alpha,
    beta,
    evalCp: bestScore,
    bestMove,
    bestScoreCp: bestScore,
    nodesVisited,
    cutoffs,
    prunedCount,
    message: bestMove
      ? `Search complete — bestmove ${bestMove.uci} (${bestMove.san}) · ${formatScore(bestScore)}`
      : 'Search complete — no legal moves.',
  });

  return {
    steps,
    rootMoves,
    totalNodes: nodesVisited,
    totalCutoffs: cutoffs,
    totalPruned: prunedCount,
    minimaxNodes,
    bestMove,
    bestScoreCp: bestScore,
  };
}

export function ChessEngineDemo() {
  const [presetId, setPresetId] = useState<string>('tactical');
  const [stepIdx, setStepIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [speedMs, setSpeedMs] = useState<number>(360);

  const preset = PRESET_POSITIONS.find((p) => p.id === presetId) ?? PRESET_POSITIONS[0];
  const initialState = useMemo(() => fenToState(preset.fen), [preset.fen]);
  const trace = useMemo(() => buildSearchTrace(initialState), [initialState]);

  const maxStep = trace.steps.length - 1;
  const clampedIdx = Math.min(stepIdx, maxStep);
  const current = trace.steps[clampedIdx] ?? trace.steps[0];

  useEffect(() => {
    if (!isRunning) return;
    if (clampedIdx >= maxStep) {
      setIsRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= maxStep) {
          setIsRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => window.clearInterval(timer);
  }, [isRunning, clampedIdx, maxStep, speedMs]);

  const handlePreset = (id: string) => {
    setPresetId(id);
    setStepIdx(0);
    setIsRunning(true);
  };

  const handleNextRoot = () => {
    setIsRunning(false);
    if (clampedIdx >= maxStep) return;
    const nextIdx = trace.steps.findIndex(
      (s, i) => i > clampedIdx && s.kind === 'root',
    );
    setStepIdx(nextIdx >= 0 ? nextIdx : maxStep);
  };

  const handleJumpToRoot = (rootIdx: number) => {
    setIsRunning(false);
    const target = trace.steps.findIndex(
      (s) => s.kind === 'root' && s.rootIndex === rootIdx,
    );
    if (target >= 0) setStepIdx(target);
  };

  const traceWindow = useMemo(() => {
    const start = Math.max(0, clampedIdx - 9);
    return trace.steps.slice(start, clampedIdx + 1);
  }, [trace.steps, clampedIdx]);

  const savedPct =
    trace.minimaxNodes > 0
      ? Math.max(
          0,
          Math.round((current.prunedCount / trace.minimaxNodes) * 1000) / 10,
        )
      : 0;

  const arrowColor =
    current.kind === 'cutoff'
      ? '#B44336'
      : current.kind === 'best' || current.kind === 'done'
      ? '#1C3520'
      : '#A8823A';

  const sqCenter = (sq: number) => ({
    x: (sq % 8) * 12.5 + 6.25,
    y: Math.floor(sq / 8) * 12.5 + 6.25,
  });

  const activeMove = current.activeMove;
  const fromPt = activeMove ? sqCenter(activeMove.from) : null;
  const toPt = activeMove ? sqCenter(activeMove.to) : null;

  // Map alpha/beta score gauge across [-1000, +1000] cp
  const gaugePct = (score: number) => {
    if (!Number.isFinite(score)) return score < 0 ? 0 : 100;
    const clamped = Math.max(-1000, Math.min(1000, score));
    return ((clamped + 1000) / 2000) * 100;
  };
  const alphaGauge = gaugePct(current.alpha);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Animated Alpha-Beta Search Board + Controls (exact sibling of FPGA Dial) */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="p-4 sm:p-5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-xs text-[#3F3E39] mb-3">
            <span>Live Alpha-Beta Search (Depth 2)</span>
            <span className="font-mono tabular-nums">
              Step {current.step} / {maxStep}
            </span>
          </div>

          <div className="relative aspect-square w-full max-w-[330px] border border-[#C9C5BC] rounded-lg overflow-hidden bg-white select-none">
            <div className="grid grid-cols-8 grid-rows-8 w-full h-full">
              {Array.from({ length: 64 }).map((_, sq) => {
                const r = Math.floor(sq / 8);
                const c = sq % 8;
                const isDark = (r + c) % 2 === 1;
                const piece = current.board[sq];
                const isFrom = activeMove?.from === sq;
                const isTo = activeMove?.to === sq;

                let bgClass = isDark ? 'bg-[#D5D0C5]' : 'bg-[#F6F3EC]';
                if (isFrom || isTo) {
                  if (current.kind === 'cutoff') {
                    bgClass = isDark ? 'bg-[#DFBEB9]' : 'bg-[#F5E2DF]';
                  } else if (current.kind === 'best' || current.kind === 'done') {
                    bgClass = isDark ? 'bg-[#B1C7B4]' : 'bg-[#DBE9DD]';
                  } else {
                    bgClass = isDark ? 'bg-[#DECDA2]' : 'bg-[#F3E8CB]';
                  }
                }

                return (
                  <div
                    key={sq}
                    aria-label={sqToAlgebraic(sq)}
                    className={`relative flex items-center justify-center transition-colors duration-150 ${bgClass}`}
                  >
                    {c === 0 && (
                      <span className="absolute top-0.5 left-0.5 text-[8.5px] font-mono text-[#5D584D] leading-none">
                        {8 - r}
                      </span>
                    )}
                    {r === 7 && (
                      <span className="absolute bottom-0.5 right-0.5 text-[8.5px] font-mono text-[#5D584D] leading-none">
                        {'abcdefgh'[c]}
                      </span>
                    )}
                    {piece && (
                      <span className="text-[1.6rem] sm:text-[1.85rem] leading-none text-[#161614] transition-transform duration-150">
                        {PIECE_UNICODE[`${piece.color}${piece.type}`]}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {fromPt && toPt && (
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="live-ab-arrow"
                    markerWidth="5"
                    markerHeight="5"
                    refX="3.6"
                    refY="2.5"
                    orient="auto"
                  >
                    <polygon points="0,0.4 4.8,2.5 0,4.6" fill={arrowColor} />
                  </marker>
                </defs>
                <circle cx={fromPt.x} cy={fromPt.y} r="1.9" fill={arrowColor} opacity="0.85" />
                <line
                  x1={fromPt.x}
                  y1={fromPt.y}
                  x2={toPt.x}
                  y2={toPt.y}
                  stroke={arrowColor}
                  strokeWidth="1.9"
                  strokeDasharray={current.kind === 'cutoff' ? '2.5 2' : undefined}
                  strokeLinecap="round"
                  opacity="0.9"
                  markerEnd="url(#live-ab-arrow)"
                />
              </svg>
            )}
          </div>

          <div className="w-full text-center mt-3 min-h-[22px]">
            <span
              className={`text-xs font-medium ${
                current.kind === 'cutoff'
                  ? 'text-[#8C342B] font-semibold'
                  : current.kind === 'best' || current.kind === 'done'
                  ? 'text-[#1E3B23] font-semibold'
                  : 'text-[#3F3E39]'
              }`}
            >
              {current.message}
            </span>
          </div>
        </div>

        {/* Position Presets & Playback Controls */}
        <div className="p-4 bg-white border border-[#D2CFC7] rounded-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#161614]">
              Test Position
            </span>
            <div className="flex flex-wrap gap-1">
              {PRESET_POSITIONS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePreset(p.id)}
                  className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    presetId === p.id
                      ? 'bg-[#161614] text-white'
                      : 'bg-[#F2F1EE] text-[#3F3E39] hover:text-[#161614]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (clampedIdx >= maxStep) setStepIdx(0);
                setIsRunning((r) => !r);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#2F4F35] rounded-lg hover:bg-[#233C28] transition-colors whitespace-nowrap shrink-0"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isRunning ? 'Pause' : 'Run Search'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setStepIdx((c) => Math.min(maxStep, c + 1));
              }}
              disabled={clampedIdx >= maxStep}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#161614] bg-white border border-[#C9C5BC] rounded-lg hover:bg-[#F2F1EE] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              +1 Step
            </button>
            <button
              type="button"
              onClick={handleNextRoot}
              disabled={clampedIdx >= maxStep}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#161614] bg-white border border-[#C9C5BC] rounded-lg hover:bg-[#F2F1EE] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              <SkipForward className="w-3.5 h-3.5" />
              Next Move
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setStepIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#161614] bg-white border border-[#C9C5BC] rounded-lg hover:bg-[#F2F1EE] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-[#ECE7DC] text-[11px] text-[#52504A]">
            <span>Playback Speed</span>
            <div className="flex items-center gap-1">
              {[
                { label: 'Slow', ms: 650 },
                { label: 'Normal', ms: 360 },
                { label: 'Fast', ms: 130 },
              ].map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSpeedMs(s.ms)}
                  className={`px-2 py-0.5 rounded-[4px] font-medium transition-colors ${
                    speedMs === s.ms
                      ? 'bg-[#161614] text-white'
                      : 'text-[#52504A] hover:bg-[#F2F1EE]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Live Counters + Dark Alpha-Beta Trace Stream + Clickable Root Pipeline */}
      <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
        {/* 4 Live Counter Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
            <p className="text-xs text-[#3F3E39]">Nodes Visited</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#161614] mt-1">
              {current.nodesVisited}
            </p>
            <p className="text-[11px] font-mono text-[#52504A] tabular-nums">
              Final: {trace.totalNodes}
            </p>
          </div>

          <div className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
            <p className="text-xs text-[#3F3E39]">Best Move (PV)</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#2F4F35] mt-1">
              {current.bestMove ? current.bestMove.san : '—'}
            </p>
            <p className="text-[11px] font-mono text-[#52504A] tabular-nums">
              α = {formatScore(current.bestScoreCp)}
            </p>
          </div>

          <div className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
            <p className="text-xs text-[#3F3E39]">β-Cutoffs</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#8C342B] mt-1">
              {current.cutoffs}
            </p>
            <p className="text-[11px] font-mono text-[#52504A] tabular-nums">
              Final: {trace.totalCutoffs}
            </p>
          </div>

          <div className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
            <p className="text-xs text-[#3F3E39]">Pruned Nodes</p>
            <p className="text-xl font-mono font-semibold tabular-nums text-[#161614] mt-1">
              {current.prunedCount}
            </p>
            <p className="text-[11px] font-mono text-[#2F4F35] tabular-nums">
              {savedPct}% skipped
            </p>
          </div>
        </div>

        {/* Dark Live Alpha-Beta Trace Console (sibling of FPGA Cyclesim Waveform) */}
        <div className="p-4 bg-[#161614] text-[#E6E5E0] rounded-xl space-y-4">
          <div className="flex items-center justify-between text-xs text-[#9A9A94]">
            <span>Alpha-Beta Search Trace</span>
            <span className="font-mono tabular-nums">
              Minimax total: {trace.minimaxNodes.toLocaleString()} nodes
            </span>
          </div>

          {/* Animated [α, β] Lower-Bound Gauge */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
              <span className="text-[#A8C0AC]">
                α (best guaranteed): {formatScore(current.alpha)}
              </span>
              <span className="text-[#E0BE74]">
                β (cutoff ceiling): {formatScore(current.beta)}
              </span>
            </div>
            <div className="h-2.5 w-full bg-[#2A2C29] rounded-xs overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-[#2F4F35] to-[#7CA082] transition-all duration-200"
                style={{ width: `${alphaGauge}%` }}
              />
              <span
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-1/2 w-px bg-white/30"
              />
            </div>
          </div>

          {/* Rolling live event feed */}
          <div className="space-y-1 font-mono text-[11.5px] leading-snug max-h-[196px] overflow-y-auto">
            {traceWindow.map((ev) => {
              const isLatest = ev.step === current.step;
              const tagClass =
                ev.kind === 'cutoff'
                  ? 'text-[#F29A8E]'
                  : ev.kind === 'best' || ev.kind === 'done'
                  ? 'text-[#A8C0AC]'
                  : ev.kind === 'root'
                  ? 'text-[#F0D694]'
                  : 'text-[#9A9A94]';

              const tagLabel =
                ev.kind === 'cutoff'
                  ? 'CUT '
                  : ev.kind === 'best'
                  ? 'α ↑ '
                  : ev.kind === 'done'
                  ? 'DONE'
                  : ev.kind === 'root'
                  ? 'ROOT'
                  : ev.kind === 'eval'
                  ? 'EVAL'
                  : 'INIT';

              return (
                <div
                  key={ev.step}
                  className={`flex items-baseline gap-2.5 px-2 py-1 rounded-[3px] transition-colors ${
                    isLatest ? 'bg-white/10 text-white' : 'text-[#BEBEB8]'
                  }`}
                >
                  <span className="text-[10px] text-[#7A7A74] w-7 shrink-0 tabular-nums">
                    {String(ev.step).padStart(3, '0')}
                  </span>
                  <span className={`font-semibold w-10 shrink-0 ${tagClass}`}>
                    {tagLabel}
                  </span>
                  <span className="truncate">{ev.message}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clickable Root Move Pipeline (sibling of FPGA Parsed Instruction Pipeline) */}
        <div className="p-4 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-sans text-xs font-semibold text-[#161614]">
              Root Move Pipeline ({trace.rootMoves.length} legal moves, MVV-LVA order)
            </h4>
            <span className="text-xs text-[#3F3E39]">Click any move to jump</span>
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-[120px] overflow-y-auto">
            {trace.rootMoves.map((m, idx) => {
              const isActive = current.rootIndex === idx;
              const isDone = current.rootIndex > idx;
              const isBest = current.bestMove?.uci === m.uci;

              return (
                <button
                  key={m.uci}
                  type="button"
                  onClick={() => handleJumpToRoot(idx)}
                  className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#2F4F35] text-white border-[#2F4F35]'
                      : isBest
                      ? 'bg-[#E7EFE7] text-[#16301B] border-[#2F4F35] font-semibold'
                      : isDone
                      ? 'bg-white text-[#6B675E] border-[#D2CFC7]'
                      : 'bg-white text-[#161614] border-[#C9C5BC] hover:border-[#161614]'
                  }`}
                >
                  {m.san}
                  {isBest ? ' ★' : ''}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
