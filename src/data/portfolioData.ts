export type DemoId = 'chess' | 'fpga' | 'nse-research' | 'llm-rag';

export interface AchievementItem {
  id: string;
  tier: 'flagship' | 'benchmark';
  highlight: string;
  event: string;
  eventTag?: string;
  organizer: string;
  category: 'algorithms' | 'quant' | 'hardware';
  categoryLabel: string;
  year: string;
  rankLabel: string;
  rankValue: string;
  poolLabel: string;
  poolValue: string;
  percentileFill?: number;
  summary: string;
  detailOverview: string;
  detailHighlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlightMetric: string;
  logoPath?: string;
  link?: string;
  linkLabel?: string;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface ProjectItem {
  id: DemoId;
  slug?: string;
  title: string;
  subtitle: string;
  status: string;
  kind: 'Systems' | 'AI / RAG' | 'Legal AI / RAG' | 'Research' | 'Hardware RTL';
  stack: string[];
  metrics: { label: string; value: string }[];
  summary: string;
  repoUrl?: string;
  architectureNotes?: {
    overview: string;
    decisions: { title: string; detail: string }[];
    codeSnippetTitle: string;
    codeSnippet: string;
  };
}

export const PROFILE = {
  name: 'Harshvardhan Bablani',
  location: 'Delhi, India',
  email: 'harshvardhanbablani@gmail.com',
  phone: '+91 9625232343',
  resumePath: '/assets/aistudio/harshvardhan_dec_2026_e8cd3e59.pdf',
  github: 'https://github.com/harshvardhan-bablani',
  linkedin: 'https://www.linkedin.com/in/harshvardhan-bablani-865688303',
};

export const EDUCATION = {
  institution: 'VIPS (GGSIPU)',
  degree: 'B.Tech CSE',
  cgpa: '8.89 / 10',
  period: '2025 – 2029',
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'icpc-huawei',
    tier: 'flagship',
    highlight: 'Top 1%',
    event: 'ICPC Online Challenge 1',
    eventTag: 'ICPC × Huawei',
    organizer: 'ICPC × Huawei',
    category: 'algorithms',
    categoryLabel: 'Algorithms',
    year: '2026',
    rankLabel: 'Global Rank',
    rankValue: '#379',
    poolLabel: 'Field',
    poolValue: '34,000+',
    percentileFill: 99,
    summary: 'C++20 edge-cloud LLM scheduling optimization.',
    detailOverview:
      'Global algorithmic and systems optimization challenge hosted by ICPC and Huawei, centered on scheduling edge-cloud LLM workloads under strict performance constraints.',
    detailHighlights: [
      'Placed #379 globally out of 34,000+ participants (top 1%).',
      'Engineered a C++20 scheduling solution for edge-cloud LLM workloads.',
      'Focused on algorithmic efficiency, deterministic execution, and tight resource limits.',
    ],
  },
  {
    id: 'imc-prosperity',
    tier: 'flagship',
    highlight: 'Top 2%',
    event: 'IMC Prosperity 4',
    eventTag: 'IMC Trading',
    organizer: 'IMC Trading',
    category: 'quant',
    categoryLabel: 'Quant & Math',
    year: '2026',
    rankLabel: 'India / Global',
    rankValue: '#125 IN · #726',
    poolLabel: 'Field',
    poolValue: '33,300+',
    percentileFill: 98,
    summary: '14-day algorithmic & manual trading across 50+ products.',
    detailOverview:
      'Global 14-day quantitative trading competition hosted by IMC Trading combining algorithmic strategy design, market reasoning, and manual trading across 50+ simulated products.',
    detailHighlights: [
      'Finished #125 in India and #726 globally out of 33,300+ participants (top 2%).',
      'Built and iterated trading strategies over 14 days across 50+ products.',
      'Balanced quantitative modeling, risk control, and probability-driven decisions.',
    ],
  },
  {
    id: 'npc-janestreet',
    tier: 'flagship',
    highlight: 'Top 50',
    event: 'National Probability Challenge',
    eventTag: 'IITB × Jane Street',
    organizer: 'IIT Bombay × Jane Street',
    category: 'quant',
    categoryLabel: 'Quant & Math',
    year: '2026',
    rankLabel: 'Standing',
    rankValue: 'National Finalist',
    poolLabel: 'Venue',
    poolValue: 'IIT Bombay',
    percentileFill: 96,
    summary: 'Selected for national finale in probability and game theory.',
    detailOverview:
      'National probability, combinatorics, and game theory competition co-hosted by IIT Bombay and Jane Street, culminating in an on-campus finale for top qualifiers.',
    detailHighlights: [
      'Placed in the Top 50 as a National Finalist.',
      'Qualified for the national finale hosted at IIT Bombay.',
      'Solved rigorous problem sets spanning probability and game theory.',
    ],
  },
  {
    id: 'advent-fpga',
    tier: 'benchmark',
    highlight: 'Recognized',
    event: 'Advent of FPGA',
    eventTag: 'Jane Street',
    organizer: 'Jane Street',
    category: 'hardware',
    categoryLabel: 'Hardware',
    year: '2026',
    rankLabel: 'Standing',
    rankValue: 'Recognized',
    poolLabel: 'Language',
    poolValue: 'OCaml RTL',
    summary: 'Hardcaml (OCaml) RTL for AoC 2025 Day 1: Secret Entrance verified against Python.',
    detailOverview:
      'Clocked Register Transfer Level (RTL) implementation of Advent of Code 2025 – Day 1: Secret Entrance built in Hardcaml (OCaml) for the Jane Street FPGA Challenge, verified against a Python reference model.',
    detailHighlights: [
      'Modeled a sequential 3-register datapath: pos[6:0] (reset 50), remaining_steps[15:0], and zero_count[31:0].',
      'Checked next dial position on every active click to count both mid-rotation and end-of-instruction zero hits.',
      'Validated on the official AoC example (L68 L30 R48 L5 R60 L55 L1 L99 R14 L82) yielding Part 1: 3 and Part 2: 6.',
    ],
  },
  {
    id: 'codeforces-pupil',
    tier: 'benchmark',
    highlight: 'Pupil (1263)',
    event: 'Codeforces',
    eventTag: 'Competitive Programming',
    organizer: 'Codeforces',
    category: 'algorithms',
    categoryLabel: 'Algorithms',
    year: '2026',
    rankLabel: 'Peak Rating',
    rankValue: 'Pupil (1263)',
    poolLabel: 'Focus',
    poolValue: 'Rated Contests',
    summary: 'Competitive programming and algorithmic problem solving.',
    detailOverview:
      'Ongoing rated algorithmic contest participation on Codeforces focusing on speed, correctness, and complexity analysis under strict time limits.',
    detailHighlights: [
      'Achieved a peak Codeforces rating of 1,263 (Pupil).',
      'Consistent participation in rated algorithmic rounds.',
      'Strong focus on dynamic programming, graphs, trees, and binary search.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chess',
    slug: 'binary-chess-engine',
    title: 'Binary Chess Engine',
    subtitle: 'C++17 Bitboards · Alpha-Beta · UCI',
    status: '2026',
    kind: 'Systems',
    stack: ['C++17', 'Bitboards', 'Alpha-Beta', 'UCI'],
    metrics: [
      { label: 'Move Gen', value: '9.5M nodes/s' },
      { label: 'Search', value: '265k nodes/s' },
      { label: 'RAM', value: '< 50 MB' },
    ],
    summary: 'Zero-dependency C++17 bitboard engine with 6-ply search in 3s and UCI CI.',
    repoUrl: 'https://github.com/harshvardhan-bablani/Binary-Chess-Engine',
    architectureNotes: {
      overview:
        'Zero-dependency C++17 chess engine packing piece masks into 64-bit integers with hardware bit-intrinsics for O(1) board queries.',
      decisions: [
        {
          title: '64-Bit Bitboards & Intrinsics',
          detail: '9.5M nodes/sec verified perft move generation with zero heap allocations inside search.',
        },
        {
          title: 'Iterative Deepening & Alpha-Beta',
          detail: '265k nodes/sec (6-ply in 3s) single-core search under 50 MB RAM.',
        },
        {
          title: 'UCI Protocol & GitHub Actions CI',
          detail: 'Automated perft edge-case suites and dynamic time-control allocation.',
        },
      ],
      codeSnippetTitle: 'Bitboard & Alpha-Beta Search Core (C++17)',
      codeSnippet: `struct Board {
  uint64_t pieces[2][6];
  uint64_t occupancy[3]; // WHITE, BLACK, BOTH
  Side toMove;
};

int alphaBeta(Board& pos, int depth, int alpha, int beta) {
  if (depth == 0) return evaluate(pos);
  MoveList moves = generateLegalMoves(pos);
  if (moves.empty()) {
    return inCheck(pos, pos.toMove) ? -MATE_SCORE + pos.ply : 0;
  }
  orderCapturesFirst(moves);
  for (const Move m : moves) {
    pos.makeMove(m);
    int score = -alphaBeta(pos, depth - 1, -beta, -alpha);
    pos.unmakeMove(m);
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}`,
    },
  },
  {
    id: 'llm-rag',
    slug: 'lawscope',
    title: 'Lawscope',
    subtitle: 'Temporal Legal RAG · IPC/CrPC/IEA → BNS/BNSS/BSA',
    status: '2026',
    kind: 'Legal AI / RAG',
    stack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'ChromaDB',
      'SQLite',
      'BM25',
      'sentence-transformers',
      'GitHub Actions',
    ],
    metrics: [
      { label: 'Corpus', value: '1,229 docs' },
      { label: 'Hit@5 / MRR', value: '1.000 / 0.925' },
      { label: 'Tests', value: '144 (117 CI)' },
    ],
    summary:
      'Temporal legal RAG over 1,229 docs (6,106 chunks) resolving the 1 July 2024 IPC→BNS transition with a zero-LLM 3-gate citation verifier.',
    repoUrl: 'https://github.com/harshvardhan-bablani/lawscope',
    architectureNotes: {
      overview:
        'End-to-end legal research system for Indian criminal law over a 1,229-document corpus (1,105 statute cards, 120 Supreme Court judgments, 4 case files; 6,106 chunks). Every matter is pinned to an incident date and resolved across the 1 July 2024 IPC/CrPC/IEA → BNS/BNSS/BSA transition via a 593-row IPC↔BNS concordance.',
      decisions: [
        {
          title: 'Zero-LLM 3-Gate Citation Verifier',
          detail:
            'Checks (1) existence & matter-access scope, (2) metadata & temporal validity, and (3) exact character-span containment—returning ACCESS_DENIED, OUT_OF_FORCE, OFFSET_MISMATCH, or QUOTE_NOT_FOUND so claims pass only when verbatim inside an in-scope, in-force source.',
        },
        {
          title: '5-Node LangGraph Workflow',
          detail:
            'Temporal scope → hybrid retrieval → conflict detection → drafting → verification with one bounded retry on failure, SQLite checkpointing, thread history, and injectable extractive/LLM drafters.',
        },
        {
          title: 'Benchmarked Retrieval Pipeline (40-Query Set)',
          detail:
            'Dense-only: Hit@5 0.950, Recall@5 0.921, MRR 0.883 (20.3 ms). Hybrid BM25+dense RRF: Hit@5 0.950, Recall@5 0.950, MRR 0.871 (30.6 ms). Hybrid + 1-hop citation graph + CrossEncoder reranking: Hit@5 1.000, Recall@5 0.983, MRR 0.925 (570.6 ms median latency).',
        },
        {
          title: 'FastAPI Service, Streamlit UI & Lean CI',
          detail:
            'FastAPI service with 7 core routes (including SSE streaming research and background ingestion with matter-scoped job polling) plus 1 UI helper route. Clean CI venv with 11 lightweight deps runs 117 passed tests (no torch/Chroma/LangGraph) via lazy imports.',
        },
      ],
      codeSnippetTitle: 'Three-Gate Citation Verifier Contract',
      codeSnippet: `def verify_citation(claim, matter_ctx, source_store) -> VerifyResult:
    # Gate 1: Existence & matter-access scope
    src = source_store.get(claim.doc_id)
    if src is None or claim.matter_id != matter_ctx.matter_id:
        return VerifyResult(ok=False, code="ACCESS_DENIED")

    # Gate 2: Metadata & temporal validity against incident date
    if not is_in_force(src, on_date=matter_ctx.incident_date):
        return VerifyResult(ok=False, code="OUT_OF_FORCE")

    # Gate 3: Exact character-span containment (zero LLM)
    span = src.text[claim.start : claim.end]
    if span != claim.quote:
        code = "QUOTE_NOT_FOUND" if claim.quote not in src.text else "OFFSET_MISMATCH"
        return VerifyResult(ok=False, code=code)

    return VerifyResult(ok=True, code="VERIFIED")`,
    },
  },
  {
    id: 'fpga',
    slug: 'advent-of-fpga',
    title: 'Jane Street Advent of FPGA',
    subtitle: 'AoC 2025 Day 1 · Hardcaml OCaml RTL',
    status: '2025 – 2026',
    kind: 'Hardware RTL',
    stack: ['Hardcaml', 'OCaml', 'RTL', 'Cyclesim'],
    metrics: [
      { label: 'Registers', value: '7b · 16b · 32b' },
      { label: 'HDL / Sim', value: 'Hardcaml · Cyclesim' },
      { label: 'AoC Example', value: 'P1: 3 · P2: 6' },
    ],
    summary:
      'Sequential Hardcaml RTL for AoC 2025 Day 1: Secret Entrance, counting dial zero-crossings per clock click.',
    repoUrl: 'https://github.com/harshvardhan-bablani/Jane-Street-Advent-Of-FPGA',
    architectureNotes: {
      overview:
        'Translates Advent of Code 2025 – Day 1: Secret Entrance into a synthesizable clocked Hardcaml design where each clock cycle executes one dial click. A Python reference model validates correctness alongside the Cyclesim testbench.',
      decisions: [
        {
          title: 'Three-Register Sequential Datapath',
          detail:
            'Replaces software loops with pos[6:0] (reset 50), remaining_steps[15:0] (tracks clicks left per instruction), and zero_count[31:0].',
        },
        {
          title: 'Single-Cycle Modulo-100 Wrap',
          detail:
            'Combinational mux logic wraps 99 → 0 (right) and 0 → 99 (left) on every active clock tick without division hardware.',
        },
        {
          title: 'Exact Zero-Hit Detection & Scaling',
          detail:
            'Only increments zero_count when moving and landing on 0, excluding idle and reset cycles. Scales to 10×–1000× larger distances with zero RTL changes.',
        },
      ],
      codeSnippetTitle: 'Safe_dial Module (RTL/synthesizable_RTL.ml)',
      codeSnippet: `module Safe_dial = struct
  module I = struct
    type 'a t = {
      clk         : 'a;
      reset       : 'a;
      dir         : 'a;
      instr_valid : 'a;
      instr_dist  : 'a [@bits 16];
    } [@@deriving hardcaml]
  end

  module O = struct
    type 'a t = {
      pos        : 'a [@bits 7];
      zero_count : 'a [@bits 32];
    } [@@deriving hardcaml]
  end

  let create (_scope : Scope.t) (i : _ I.t) =
    let load_instr = i.instr_valid &: (remaining_steps ==:. 0) in
    let moving = remaining_steps >:. 0 in
    (* pos[6:0] resets to 50; wraps 99 -> 0 (R) and 0 -> 99 (L) *)
    let pos = reg_fb ~width:7 ~clock:i.clk ~reset:i.reset
      ~reset_value:(Signal.of_int ~width:7 50) (fun _ ->
        mux2 moving
          (mux2 i.dir
            (mux2 (pos ==:. 99) (of_int ~width:7 0) (pos +:. 1))
            (mux2 (pos ==:. 0)  (of_int ~width:7 99) (pos -:. 1)))
          pos)
    in
    let zero_hit = moving &: (pos ==:. 0) in
    let zero_count = reg_fb ~width:32 ~clock:i.clk ~reset:i.reset
      ~reset_value:(Signal.of_int ~width:32 0)
      (fun d -> mux2 zero_hit (d +:. 1) d)
    in
    { O.pos; zero_count }
end`,
    },
  },
];

export const RESEARCH_ITEM: ProjectItem = {
  id: 'nse-research',
  title: 'Pre-Announcement Trading in Indian Equities',
  subtitle: 'A Quantitative Event Study · Working Paper · 2026',
  status: 'Working Paper · 2026',
  kind: 'Research',
  stack: ['Python', 'NumPy', 'pandas', 'Event Bootstraps', 'SHA-256 Frozen'],
  metrics: [
    { label: 'NSE Sessions', value: '2,939' },
    { label: 'Events / Pairs', value: '93 / 7,388' },
    { label: 'Pseudo-Event FPR', value: '33.4%' },
    { label: 'Net Excess @ 115bps', value: '-1.72%' },
  ],
  summary:
    'Hash-frozen quantitative event study across 2,939 NSE sessions (2015–2026) and 93 policy events (91 entered, 7,388 pairs): no detectable pre-announcement footprint and Track A loses 1.72% net of 115 bps cash-equity friction.',
};

export const ALL_DEMOS: ProjectItem[] = [...PROJECTS, RESEARCH_ITEM];

export function getProjectPath(idOrSlug: string): string {
  const project = PROJECTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  return project?.slug ? `/projects/${project.slug}` : '/';
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'codegram',
    role: 'Founder & Full-Stack Developer',
    organization: 'CodeGram',
    period: 'Nov 2026 – Present',
    location: 'India',
    highlightMetric: '650+ Members · 150+ Users',
    logoPath: '/assets/aistudio/logo_f359f407.png',
    link: 'https://codegram.co.in/',
    linkLabel: 'codegram.co.in',
    summary:
      'Founded a competitive programming community (650+ members) and built its full-stack contest platform solo (150+ active signed-in users).',
    highlights: [
      'Scaled the community from zero to 650+ members, running peer-learning tracks alongside problem setting and hosting rated-style Codeforces contests.',
      'Architected and deployed the full-stack platform solo on Firebase (Auth, Firestore, Hosting) serving 150+ active signed-in users with role-scoped security rules and NoSQL schemas built for 1,000+ user scale.',
      'Engineered authenticated session flows, self-serve contest registration, real-time leaderboard sync, and progress dashboards tracking ratings, solves, and round standings.',
    ],
    skills: ['Firebase Auth', 'Firestore Rules', 'NoSQL Modeling', 'Problem Setting', 'Real-Time Leaderboards'],
  },
  {
    id: 'kwoc',
    role: 'Open Source Contributor — pgQuant (Rust, SQL, PostgreSQL)',
    organization: 'Kharagpur Winter of Code (KWoC) · IIT Kharagpur',
    period: 'Dec 2026 – Present',
    location: 'Remote',
    highlightMetric: '20 Merged PRs',
    link: 'https://github.com/pranshu05/pgQuant/pulls?q=is:pr+state:closed+author:harshvardhan-bablani',
    linkLabel: 'View 20 Merged PRs',
    summary:
      'Authored 20 merged Rust pull requests for pgQuant, a PostgreSQL quantitative finance extension.',
    highlights: [
      'Authored 20 merged pull requests in Rust for pgQuant (PostgreSQL quant extension), implementing options pricing (Black-Scholes, Greeks, implied volatility, CRR binomial tree American options) and risk analytics (EWMA covariance, rolling VaR/ES, Kupiec/Christoffersen backtesting, Sharpe/Sortino, Calmar, tracking error, information ratio, alpha/beta).',
      'Optimized rolling-window VaR/ES to a single-pass computation, added Welford accumulation for Sharpe ratio numerical stability, hardened Black-Scholes and zero-volatility binomial edge cases, and added pgq_ SQL aliases with SPI numeric query support.',
    ],
    skills: ['Rust', 'SQL', 'PostgreSQL', 'SPI', 'Quantitative Finance', 'Options Pricing'],
  },
  {
    id: 'adobe',
    role: 'Intern — Adobe Express',
    organization: 'Adobe',
    period: 'Aug 2025 – Sep 2025',
    location: 'Remote',
    highlightMetric: '30+ Trained',
    summary:
      'Selected for a 1-month Adobe Express product internship focused on design and generative workflows.',
    highlights: [
      'Mastered Adobe Express design systems and generative workflows over the course of the 1-month product program.',
      'Led a live training workshop demonstrating practical workflows for 30+ students and IT professionals.',
    ],
    skills: ['Adobe Express', 'Generative Workflows', 'Live Workshops'],
  },
];

export interface SkillEntry {
  name: string;
  focus: string;
  usedIn: string;
}

export interface SkillGroup {
  id: string;
  numeral: string;
  category: string;
  tagline: string;
  items: SkillEntry[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    numeral: 'I',
    category: 'Languages',
    tagline: 'Systems, quantitative & hardware programming',
    items: [
      {
        name: 'C++ (C++17/20)',
        focus: 'Zero-dependency bitboard chess engine (9.5M nodes/s perft, 265k nodes/s search) and edge-cloud LLM scheduling.',
        usedIn: 'Binary Chess Engine · ICPC Online Challenge 1',
      },
      {
        name: 'C',
        focus: 'Deterministic memory control, pointers, and low-level systems fundamentals.',
        usedIn: 'Systems & Core CS',
      },
      {
        name: 'Rust',
        focus: '20 merged PRs for pgQuant implementing options pricing, risk analytics, single-pass VaR/ES, and Welford stability.',
        usedIn: 'KWoC · pgQuant (IIT Kharagpur)',
      },
      {
        name: 'Python',
        focus: 'Quantitative trading backtests, vectorized event-study pipelines, RTL reference verification, and RAG orchestration.',
        usedIn: 'IMC Prosperity 4 · NSE Research · Advent of FPGA · Lawscope',
      },
      {
        name: 'Kotlin',
        focus: 'Concise, type-safe algorithmic implementations and competitive problem solving.',
        usedIn: 'Competitive Programming',
      },
      {
        name: 'Hardcaml (OCaml)',
        focus: 'Synthesizable RTL implementing clocked state transitions, circular-dial wraparound, and zero-crossing logic.',
        usedIn: 'Jane Street Advent of FPGA',
      },
      {
        name: 'SQL',
        focus: 'PostgreSQL SPI numeric queries, pgq_ SQL aliases, and WAL-mode SQLite schema design and range filtering.',
        usedIn: 'pgQuant · Lawscope',
      },
    ],
  },
  {
    id: 'core',
    numeral: 'II',
    category: 'Core',
    tagline: 'Algorithmic, software & quantitative foundations',
    items: [
      {
        name: 'Data Structures & Algorithms',
        focus: '350+ solved problems spanning dynamic programming, graphs, trees, and binary search; Codeforces Pupil (1263).',
        usedIn: 'ICPC × Huawei · Codeforces · CodeGram',
      },
      {
        name: 'Object-Oriented Programming (OOP)',
        focus: 'Clean modular abstractions, state boundaries, and maintainable architectures across multi-file projects.',
        usedIn: 'Binary Chess Engine · CodeGram',
      },
      {
        name: 'Quantitative Modeling',
        focus: 'Options pricing (Black-Scholes, Greeks, CRR trees), risk analytics, trading strategies, and 115 bps friction modeling.',
        usedIn: 'pgQuant · IMC Prosperity 4 · NSE Event Study',
      },
      {
        name: 'Statistical Inference',
        focus: 'Matched placebos, event-clustered bootstraps, false-positive audits (33.4%), and Kupiec/Christoffersen backtesting.',
        usedIn: 'NSE Event Study · pgQuant · NPC',
      },
    ],
  },
  {
    id: 'ai-data',
    numeral: 'III',
    category: 'AI & Data',
    tagline: 'Vectorized pipelines, temporal RAG & evaluation',
    items: [
      {
        name: 'NumPy',
        focus: 'Vectorized numerical arrays driving large-scale equity event-study computations.',
        usedIn: 'NSE Pre-Announcement Event Study',
      },
      {
        name: 'pandas',
        focus: 'Tabular processing across 2,939 NSE sessions and 93 hash-frozen policy events (7,388 pairs).',
        usedIn: 'NSE Pre-Announcement Event Study',
      },
      {
        name: 'LangGraph',
        focus: '5-node research workflow with bounded verification retry and SqliteSaver checkpointing.',
        usedIn: 'Lawscope',
      },
      {
        name: 'LangChain',
        focus: 'Composable legal retrieval-augmented generation interfaces and injectable drafters.',
        usedIn: 'Lawscope',
      },
      {
        name: 'ChromaDB',
        focus: 'Local vector database indexing 6,106 statute and judgment chunks with matter-date scoping.',
        usedIn: 'Lawscope',
      },
      {
        name: 'BM25',
        focus: 'Lexical retrieval fused with dense embeddings via Reciprocal Rank Fusion (RRF).',
        usedIn: 'Lawscope',
      },
      {
        name: 'sentence-transformers',
        focus: 'BAAI/bge-small-en-v1.5 embeddings and BAAI/bge-reranker-base CrossEncoder reranking.',
        usedIn: 'Lawscope',
      },
      {
        name: 'Pydantic',
        focus: 'Strict typed schema enforcement for structured LegalMemo claims, APIs, and verifier contracts.',
        usedIn: 'Lawscope',
      },
      {
        name: 'Ollama',
        focus: 'Local LLM inference powering optional private document drafting without external API lock-in.',
        usedIn: 'Lawscope · Local AI Experiments',
      },
      {
        name: 'RAG',
        focus: 'Temporal hybrid retrieval, 1-hop citation graphs, CrossEncoder reranking, and deterministic verification.',
        usedIn: 'Lawscope',
      },
    ],
  },
  {
    id: 'systems-tools',
    numeral: 'IV',
    category: 'Systems & Tools',
    tagline: 'Databases, services, compilers & cloud infrastructure',
    items: [
      {
        name: 'PostgreSQL',
        focus: 'Extension development in Rust with SPI numeric query support and pgq_ SQL aliases.',
        usedIn: 'KWoC · pgQuant (IIT Kharagpur)',
      },
      {
        name: 'SQLite',
        focus: 'WAL-mode corpus storage, exact span offsets, and strict msgpack LangGraph checkpoint persistence.',
        usedIn: 'Lawscope',
      },
      {
        name: 'FastAPI',
        focus: 'Async HTTP APIs with SSE streaming research, background ingestion jobs, and matter-scoped polling.',
        usedIn: 'Lawscope',
      },
      {
        name: 'Streamlit',
        focus: 'Thin HTTP-only UI client for streaming research, verification checks, uploads, and thread history.',
        usedIn: 'Lawscope',
      },
      {
        name: 'Linux',
        focus: 'Primary development environment for native builds, profiling, and CLI toolchains.',
        usedIn: 'Systems & Open Source',
      },
      {
        name: 'CMake',
        focus: 'Reproducible cross-platform C++17 build configuration for the chess engine.',
        usedIn: 'Binary Chess Engine',
      },
      {
        name: 'GCC & Clang',
        focus: 'Native C/C++ compilation with optimization flags, strict diagnostics, and hardware bit-intrinsics.',
        usedIn: 'Binary Chess Engine · CP',
      },
      {
        name: 'Git',
        focus: 'Branch isolation, clean commit histories, and peer-reviewed open-source pull request workflows.',
        usedIn: 'KWoC (20 Merged PRs) · Projects',
      },
      {
        name: 'GitHub Actions',
        focus: 'Automated perft/UCI legality suites and lean 11-dependency Python CI pipelines.',
        usedIn: 'Binary Chess Engine · Lawscope',
      },
      {
        name: 'Firebase',
        focus: 'Auth, Firestore role-scoped security rules, NoSQL modeling, and Hosting for 150+ active signed-in users.',
        usedIn: 'CodeGram (650+ Members)',
      },
    ],
  },
];

