import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileCode2,
  GitBranch,
  Layers,
  Terminal,
} from 'lucide-react';
import {
  getProjectPath,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import { ChessEngineDemo } from './demos/ChessEngineDemo';
import { FpgaSecretEntranceDemo } from './demos/FpgaSecretEntranceDemo';
import { RagPipelineInspector } from './demos/RagPipelineInspector';

interface ProjectShowcasePageProps {
  project: ProjectItem;
  onNavigate: (path: string) => void;
}

function SectionHeading({
  numeral,
  title,
  note,
}: {
  numeral: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#C7C1B5]">
      <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#161614]">
        <span className="font-greek italic text-[#2F4F35] mr-2 font-semibold">
          {numeral}.
        </span>
        {title}
      </h2>
      {note && (
        <span className="text-xs font-mono text-[#52504A]">{note}</span>
      )}
    </div>
  );
}

function CodeBlock({
  title,
  meta,
  code,
}: {
  title: string;
  meta: string;
  code: string;
}) {
  return (
    <div className="bg-[#161614] text-[#E6E5E0] rounded-xl border border-[#2B2B27] overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#1F1F1B] border-b border-white/10 text-xs font-mono">
        <span className="text-[#E6E5E0] truncate">{title}</span>
        <span className="text-[#9A9A94] shrink-0">{meta}</span>
      </div>
      <pre className="p-4 sm:p-5 font-mono text-[12px] leading-relaxed overflow-x-auto text-[#E6E5E0]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function LawscopeDeepDive() {
  return (
    <div className="space-y-14">
      {/* Corpus & Temporal Model */}
      <section className="space-y-6">
        <SectionHeading
          numeral="β"
          title="Corpus & Temporal Model"
          note="CUTOFF_DATE_INT = 20240701"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F4F2EC] border-b border-[#D2CFC7] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#161614]">
                Indexed Corpus Breakdown
              </h3>
              <span className="text-xs font-mono text-[#52504A]">
                Idempotent ingest
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#D6D1C6] text-xs font-mono text-[#52504A]">
                    <th className="px-5 py-2.5 font-medium">Component</th>
                    <th className="px-5 py-2.5 font-medium text-right">Count</th>
                    <th className="px-5 py-2.5 font-medium">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DED3] text-[13.5px]">
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">
                      Total Documents
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums font-semibold text-[#2F4F35]">
                      1,229
                    </td>
                    <td className="px-5 py-3 text-[#3F3E39]">
                      1,105 statute cards · 120 SC judgments · 4 case files
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">
                      Indexed Chunks
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums font-semibold text-[#161614]">
                      6,106
                    </td>
                    <td className="px-5 py-3 text-[#3F3E39]">
                      1,200 char size / 200 overlap; exact slice offsets
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">
                      IPC↔BNS Concordance
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums font-semibold text-[#161614]">
                      593
                    </td>
                    <td className="px-5 py-3 text-[#3F3E39]">
                      426 Retained · 128 Change · 21 New · 18 Deleted
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">
                      Statute Cards
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums font-semibold text-[#161614]">
                      559 / 546
                    </td>
                    <td className="px-5 py-3 text-[#3F3E39]">
                      IPC cards (559) · BNS cards (546)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">
                      Citation Graph Edges
                    </td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums font-semibold text-[#161614]">
                      2,833
                    </td>
                    <td className="px-5 py-3 text-[#3F3E39]">
                      1-hop expansion during hybrid retrieval
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-5 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl space-y-3">
              <h3 className="text-sm font-semibold text-[#161614]">
                Source Datasets &amp; Sample Matters
              </h3>
              <ul className="space-y-2.5 text-[13px] leading-relaxed text-[#3F3E39]">
                <li>
                  <span className="font-mono text-[11.5px] text-[#2F4F35] block">
                    GSMS-B/indian-law-ipc-to-bns-ipc-bns &amp; bns-to-ipc
                  </span>
                  Cross-era concordance pairs; BNS→IPC dataset is authoritative where both map.
                </li>
                <li>
                  <span className="font-mono text-[11.5px] text-[#2F4F35] block">
                    Shreyasrao/Indian-law-supreme-court-judgements-2016
                  </span>
                  First 120 Supreme Court judgments citing IPC provisions with month-precision decision dates.
                </li>
                <li>
                  <span className="font-mono text-[11.5px] text-[#161614] block">
                    sample_matter_a (2024-03-15) · sample_matter_b (2024-08-15)
                  </span>
                  Pre-cutoff Arabica coffee advance (INR 17,00,000, Kochi) and post-cutoff software delivery dispute (INR 9,50,000, Pune).
                </li>
              </ul>
            </div>

            <div className="p-5 bg-[#F4F2EC] border border-[#C7C1B5] rounded-xl space-y-2">
              <h3 className="text-sm font-semibold text-[#161614]">
                Scoped Design Boundaries
              </h3>
              <p className="text-[13px] leading-relaxed text-[#3F3E39]">
                Only <strong>IPC↔BNS</strong> carries section-level concordance; CrPC↔BNSS and IEA↔BSA are routed at the <strong>Act level</strong> with an explicit warning rather than invented mappings. Statute cards are descriptive metadata compiled from mapping datasets, and cutoff checks always evaluate the <strong>incident date</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Retrieval Benchmarks & Architecture */}
      <section className="space-y-6">
        <SectionHeading
          numeral="γ"
          title="Architecture & Benchmark Trade-offs"
          note="40 golden queries · Apple silicon · 2026-12-28"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F4F2EC] border-b border-[#D2CFC7] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#161614]">
                Evaluation Results (Top-5, Doc-Level)
              </h3>
              <span className="text-xs font-mono text-[#52504A]">
                evals.benchmark
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px] text-left">
                <thead>
                  <tr className="border-b border-[#D6D1C6] text-xs font-mono text-[#52504A]">
                    <th className="px-4 py-2.5 font-medium">Configuration</th>
                    <th className="px-3 py-2.5 font-medium text-right">Hit@5</th>
                    <th className="px-3 py-2.5 font-medium text-right">Rec@5</th>
                    <th className="px-3 py-2.5 font-medium text-right">MRR</th>
                    <th className="px-4 py-2.5 font-medium text-right">Median</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DED3]">
                  <tr>
                    <td className="px-4 py-3 text-[#161614]">A. Dense only</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">0.950</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">0.921</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">0.883</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#52504A]">20.3 ms</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-[#161614]">B. Hybrid RRF (BM25 + dense)</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">0.950</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">0.950</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">0.871</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#52504A]">30.6 ms</td>
                  </tr>
                  <tr className="bg-[#EFF5F0]">
                    <td className="px-4 py-3 font-semibold text-[#161614]">
                      C. Hybrid + 1-hop graph + CrossEncoder
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#2F4F35]">1.000</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#2F4F35]">0.983</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums font-semibold text-[#2F4F35]">0.925</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#161614]">570.6 ms</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="px-5 py-3.5 text-xs leading-relaxed text-[#3F3E39] border-t border-[#D6D1C6]">
              Models: <code className="font-mono text-[11px]">BAAI/bge-small-en-v1.5</code> embeddings and <code className="font-mono text-[11px]">BAAI/bge-reranker-base</code> CrossEncoder. Graph expansion + reranking recovers every missed hit at roughly <strong>19× the median latency</strong> of hybrid RRF.
            </p>
          </div>

          <div className="lg:col-span-6">
            <CodeBlock
              title="Three-Gate Deterministic Verifier Contract"
              meta="src/verifier.py · zero LLM"
              code={`def verify_claim(conn, claim, matter_id, incident_date_int):
    # Gate 1: existence_access
    # Document must exist, be public or owned by matter_id;
    # chunk must belong to that document -> ACCESS_DENIED / NOT_FOUND

    # Gate 2: metadata_temporal
    # Claimed keys, ids, and matter ids must agree;
    # effective range & Act must cover incident_date_int
    # -> OUT_OF_FORCE / METADATA_MISMATCH

    # Gate 3: span_containment
    # Exact verbatim quote inside canonical_text[char_start:char_end]
    # No silent whitespace/case/ellipsis repair
    # -> OFFSET_MISMATCH / QUOTE_NOT_FOUND

    # On any failure: char_start = char_end = None
    # On success: status="VERIFIED" with exact offsets`}
            />
          </div>
        </div>

        {/* Repository Module Map */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { file: 'src/db.py', desc: 'WAL SQLite schema & typed CRUD helpers' },
            { file: 'src/citations.py', desc: 'Citation parser, act-level mapping & in-force checks' },
            { file: 'src/retriever.py', desc: 'Temporal scope, BM25, dense, RRF, graph & rerank' },
            { file: 'src/workflow.py', desc: '5-node LangGraph, MAX_RETRIES=1, SqliteSaver' },
          ].map((m) => (
            <div
              key={m.file}
              className="p-4 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl space-y-1"
            >
              <p className="font-mono text-xs font-semibold text-[#2F4F35]">{m.file}</p>
              <p className="text-[12.5px] leading-relaxed text-[#3F3E39]">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FastAPI HTTP API & CLI */}
      <section className="space-y-6">
        <SectionHeading
          numeral="δ"
          title="FastAPI Service, CLI & Lean CI"
          note="7 core routes + 1 UI helper · 11 CI deps"
        />

        <div className="bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F4F2EC] border-b border-[#D2CFC7] flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#161614]">
              HTTP API Endpoints (src/api/main.py)
            </h3>
            <span className="text-xs font-mono text-[#52504A]">
              uvicorn src.api.main:app --port 8000
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] text-left">
              <thead>
                <tr className="border-b border-[#D6D1C6] text-xs font-mono text-[#52504A]">
                  <th className="px-5 py-2.5 font-medium">Method</th>
                  <th className="px-4 py-2.5 font-medium">Path</th>
                  <th className="px-3 py-2.5 font-medium">Status</th>
                  <th className="px-5 py-2.5 font-medium">Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DED3]">
                {[
                  ['GET', '/health', '200', 'corpus_ready, doc/chunk/matter counts, configured LLM provider'],
                  ['POST', '/matters', '201', 'Creates matter pinned to YYYYMMDD incident_date (409 duplicate)'],
                  ['POST', '/matters/{matter_id}/documents', '202', 'Multipart .txt/.md/.pdf (max 5 MiB); background ingestion job'],
                  ['GET', '/jobs/{job_id}?matter_id=...', '200', 'Required matter_id query param must match job owner (else 404)'],
                  ['POST', '/matters/{matter_id}/query', '200', 'text/event-stream SSE: meta, node (×5 / retry), final or error'],
                  ['POST', '/verify', '200', 'Deterministic 3-gate check; date must match matter (else 400)'],
                  ['GET', '/threads/{thread_id}/history', '200', 'Checkpoint summaries newest-first from SqliteSaver (else 404)'],
                  ['GET', '/matters/{matter_id}/sources', '200', 'UI helper: public + own docs with visible_on_incident_date'],
                ].map(([method, route, code, desc]) => (
                  <tr key={route}>
                    <td className="px-5 py-2.5 font-mono text-xs font-semibold text-[#2F4F35] whitespace-nowrap">
                      {method}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs text-[#161614] whitespace-nowrap">
                      {route}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs text-[#52504A] tabular-nums">
                      {code}
                    </td>
                    <td className="px-5 py-2.5 text-[#3F3E39]">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <CodeBlock
              title="Quick Start & Verification CLI"
              meta="Python 3.12 · Offline extractive mode"
              code={`# Build corpus, SQLite, ChromaDB, citation graph & sample matters
.venv/bin/python -m src.cli ingest

# Deterministic research query (no LLM required)
.venv/bin/python -m src.cli query \\
  "For an incident on 15 March 2024, is cheating punishable under Section 420 IPC or Section 318(4) BNS?" \\
  --matter sample_matter_a --thread-id demo-a

# Verify exact citation (exit: 0 verified, 1 failed gate, 2 error)
.venv/bin/python -m src.cli verify --matter sample_matter_a --doc-id IPC-420 --quote "..."`}
            />
          </div>

          <div className="lg:col-span-6 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl p-5 sm:p-6 space-y-3">
            <h3 className="text-sm font-semibold text-[#161614] flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#2F4F35]" />
              Two-Tier Testing &amp; Honest Notes
            </h3>
            <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[#3F3E39]">
              <li>
                <strong>Lean CI suite:</strong> <code className="font-mono text-xs">requirements-ci.txt</code> ships only 11 lightweight direct dependencies (no torch, ChromaDB, or LangGraph). Verified clean run: <strong className="font-mono text-[#2F4F35]">117 passed, 2 skipped</strong> via lazy imports.
              </li>
              <li>
                <strong>Slow integration suite:</strong> 3 tests in <code className="font-mono text-xs">tests/test_slow_retrieval.py</code> exercise real embeddings, CrossEncoder reranking, and full workflow checkpoints.
              </li>
              <li>
                <strong>Drafters &amp; LLM status:</strong> Default <code className="font-mono text-xs">extractive_drafter</code> is offline and deterministic. Optional <code className="font-mono text-xs">llm_drafter</code> targets Ollama or Google Gemini; live LLM quality was not benchmarked locally without an API key or Ollama server.
              </li>
              <li>
                <strong>Thin UI &amp; Docker:</strong> Includes an HTTP-only Streamlit client (<code className="font-mono text-xs">app.py</code>) and a single-worker <code className="font-mono text-xs">python:3.12-slim</code> Dockerfile (not built locally where Docker daemon was unavailable).
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

function ChessDeepDive() {
  return (
    <div className="space-y-14">
      {/* Measured Performance & Engine Architecture */}
      <section className="space-y-6">
        <SectionHeading
          numeral="β"
          title="Measured Performance & Architecture"
          note="Single desktop core · C++17 · Zero external deps"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F4F2EC] border-b border-[#D2CFC7] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#161614]">
                Measured Engine Benchmarks
              </h3>
              <span className="text-xs font-mono text-[#52504A]">-O2 build</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[13.5px] text-left">
                <tbody className="divide-y divide-[#E3DED3]">
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">Move generation</td>
                    <td className="px-5 py-3 font-mono text-[#2F4F35] font-semibold">
                      ~9.5M perft nodes/s
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">startpos perft(5)</td>
                    <td className="px-5 py-3 font-mono text-[#161614]">
                      4,865,609 nodes in 509.6 ms
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">kiwipete perft(4)</td>
                    <td className="px-5 py-3 font-mono text-[#161614]">
                      4,085,603 nodes in 418.9 ms
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">Search speed</td>
                    <td className="px-5 py-3 font-mono text-[#161614]">
                      ~265k nodes/s
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">6-ply startpos search</td>
                    <td className="px-5 py-3 font-mono text-[#161614]">
                      ~3 s · ~812,000 nodes · best: Nf3
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium text-[#161614]">Codebase / Memory</td>
                    <td className="px-5 py-3 font-mono text-[#161614]">
                      ~1,800 LOC (src/) · &lt; 50 MB RAM
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#161614] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#2F4F35]" />
              Core Design Choices
            </h3>
            <ul className="space-y-3 text-[13.5px] leading-relaxed text-[#3F3E39]">
              <li>
                <strong>12 Bitboards (64-bit integers):</strong> Packs 6 piece types × 2 colors into <code className="font-mono text-xs">uint64_t</code> masks with GCC/Clang <code className="font-mono text-xs">__builtin_popcountll</code> and <code className="font-mono text-xs">__builtin_ctzll</code> for O(1) square queries.
              </li>
              <li>
                <strong>Legal Move Generation:</strong> Pseudo-legal moves generated per piece type, copied onto a candidate position, and filtered against king-in-check legality (castling, en passant, promotions).
              </li>
              <li>
                <strong>Alpha-Beta + Iterative Deepening + Quiescence:</strong> Always holds a completed best move under UCI time controls (<code className="font-mono text-xs">wtime/btime/winc/binc/movestogo/movetime/depth/nodes/infinite/stop</code>).
              </li>
              <li>
                <strong>Evaluation:</strong> Material (<code className="font-mono text-xs">P=100, N=320, B=330, R=500, Q=900, K=20000</code>) plus piece-square tables rewarding active centers and safe kings.
              </li>
              <li>
                <strong>Honest Trade-off:</strong> Attack functions are computed on demand (not precomputed magic tables yet) and candidate moves copy the position — keeping the engine crystal-clear and easy to verify before future transposition-table speedups.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Code Excerpts */}
      <section className="space-y-6">
        <SectionHeading
          numeral="γ"
          title="Bitboard & Search Excerpts"
          note="From README & src/"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CodeBlock
            title="Diagonal Sliding Attacks with Wrap Guard"
            meta="C++17 · bishop_attacks"
            code={`uint64_t bishop_attacks(int square, uint64_t occupied) {
    uint64_t attacks = 0;
    int directions[] = {9, 7, -7, -9};
    for (int d = 0; d < 4; d++) {
        int copy = square;
        while (true) {
            copy += directions[d];
            if (copy < 0 || copy >= 64) break;
            // Rank/file delta must match to prevent edge wrap
            if (abs((copy/8) - (square/8)) != abs((copy%8) - (square%8)))
                break;
            attacks |= (1ULL << copy);
            if (occupied & (1ULL << copy)) break;
        }
    }
    return attacks;
}`}
          />

          <CodeBlock
            title="Alpha-Beta Pruning Search Core"
            meta="C++17 · alphabeta"
            code={`int alphabeta(Position& pos, int depth, int alpha, int beta, bool maxP) {
    if (depth == 0) return evaluate(pos);
    std::vector<Move> moves = generate_moves(pos);
    order_moves(pos, moves);  // Improve pruning efficiency

    if (maxP) {
        int max_score = -INF;
        for (const Move& move : moves) {
            Position next = pos;
            make_move(next, move);
            int score = alphabeta(next, depth - 1, alpha, beta, false);
            max_score = std::max(max_score, score);
            alpha = std::max(alpha, score);
            if (beta <= alpha) break;  // Beta cutoff
        }
        return max_score;
    }
    // symmetric minimizing branch...
}`}
          />
        </div>
      </section>

      {/* Verification, CI & Build */}
      <section className="space-y-6">
        <SectionHeading
          numeral="δ"
          title="Verification Suites & CLI Modes"
          note=".github/workflows/ci.yml"
        />

        <div className="bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[13.5px] text-left">
              <thead>
                <tr className="bg-[#F4F2EC] border-b border-[#D2CFC7] text-xs font-mono text-[#52504A]">
                  <th className="px-5 py-3 font-medium">Suite</th>
                  <th className="px-4 py-3 font-medium">Result</th>
                  <th className="px-5 py-3 font-medium">Coverage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DED3]">
                <tr>
                  <td className="px-5 py-3 font-medium text-[#161614]">Perft suite</td>
                  <td className="px-4 py-3 font-mono font-semibold text-[#2F4F35] whitespace-nowrap">
                    31 / 31 (1.60 s)
                  </td>
                  <td className="px-5 py-3 text-[#3F3E39]">
                    Six standard positions to depth 4–5 matching published node counts exactly.
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-medium text-[#161614]">Rules &amp; notation</td>
                  <td className="px-4 py-3 font-mono font-semibold text-[#2F4F35] whitespace-nowrap">
                    60 / 60
                  </td>
                  <td className="px-5 py-3 text-[#3F3E39]">
                    SAN round-trips, castling, promotion, en passant, checkmate, stalemate, and draw rules.
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-medium text-[#161614]">Search test</td>
                  <td className="px-4 py-3 font-mono font-semibold text-[#2F4F35] whitespace-nowrap">
                    15 / 15
                  </td>
                  <td className="px-5 py-3 text-[#3F3E39]">
                    Quiescence captures/promotions, horizon mates, and depth/node/time limits.
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-medium text-[#161614]">UCI regression</td>
                  <td className="px-4 py-3 font-mono text-[#161614] whitespace-nowrap">
                    tests/regression.py
                  </td>
                  <td className="px-5 py-3 text-[#3F3E39]">
                    Rejects illegal castling/promotions/FENs; validates side-to-move scores &amp; <code className="font-mono text-xs">stop</code>.
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-medium text-[#161614]">Self-play referee</td>
                  <td className="px-4 py-3 font-mono text-[#161614] whitespace-nowrap">
                    tests/selfplay.py
                  </td>
                  <td className="px-5 py-3 text-[#3F3E39]">
                    Full games refereed by <code className="font-mono text-xs">python-chess</code> confirming only legal moves are played.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <CodeBlock
          title="Build & Play Modes (Linux / macOS / MSYS2)"
          meta="GCC or Clang · C++17"
          code={`make test                        # Builds and runs perft (31), rules (60), and search (15)
./build/chess-engine play        # Play interactively as White (SAN or UCI coordinates)
./build/chess-engine play black  # Play interactively as Black
./build/chess-engine terminal    # Scriptable REPL without auto-reply
./build/chess-engine             # Standard UCI mode for Arena / Cute Chess GUIs`}
        />
      </section>
    </div>
  );
}

function FpgaDeepDive() {
  return (
    <div className="space-y-14">
      {/* Problem & Register Architecture */}
      <section className="space-y-6">
        <SectionHeading
          numeral="β"
          title="Problem Specification & RTL Registers"
          note="AoC 2025 – Day 1: Secret Entrance"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#161614]">
              Part 1 vs Part 2 on a 0–99 Safe Dial
            </h3>
            <p className="text-[13.5px] leading-relaxed text-[#3F3E39]">
              A circular safe dial holds positions <strong>0–99</strong> and resets to <strong>50</strong>. Each instruction specifies a direction (<code className="font-mono text-xs">L</code> or <code className="font-mono text-xs">R</code>) and click distance.
            </p>
            <div className="space-y-2.5 text-[13px] pt-1">
              <div className="p-3.5 bg-[#F4F2EC] border border-[#D2CFC7] rounded-lg">
                <p className="font-semibold text-[#161614]">Part 1 — End-of-Instruction Count</p>
                <p className="text-[#3F3E39] mt-0.5">
                  Counts how many instructions leave the dial stopped on <code className="font-mono text-xs">0</code>.
                </p>
              </div>
              <div className="p-3.5 bg-[#EFF5F0] border border-[#8FB094] rounded-lg">
                <p className="font-semibold text-[#1E3B23]">Part 2 — Every Active Click (RTL Target)</p>
                <p className="text-[#2F4F35] mt-0.5">
                  Counts every individual clock click where <code className="font-mono text-xs">moving &amp;&amp; pos == 0</code>, including mid-rotation crossings.
                </p>
              </div>
            </div>
            <p className="text-xs font-mono text-[#52504A] pt-1">
              Official sequence: L68 L30 R48 L5 R60 L55 L1 L99 R14 L82 → P1: 3 · P2: 6
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F4F2EC] border-b border-[#D2CFC7] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#161614]">
                Safe_dial Interface &amp; Three-Register Datapath
              </h3>
              <span className="text-xs font-mono text-[#52504A]">Hardcaml (OCaml)</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px] text-left">
                <thead>
                  <tr className="border-b border-[#D6D1C6] text-xs font-mono text-[#52504A]">
                    <th className="px-4 py-2.5 font-medium">Signal</th>
                    <th className="px-3 py-2.5 font-medium">Width</th>
                    <th className="px-3 py-2.5 font-medium">Role</th>
                    <th className="px-4 py-2.5 font-medium">Behavior</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DED3]">
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs text-[#161614]">clk / reset</td>
                    <td className="px-3 py-2.5 font-mono text-xs text-[#52504A]">1b</td>
                    <td className="px-3 py-2.5 text-[#3F3E39]">Input</td>
                    <td className="px-4 py-2.5 text-[#3F3E39]">Synchronous clock and reset control</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs text-[#161614]">dir / instr_valid</td>
                    <td className="px-3 py-2.5 font-mono text-xs text-[#52504A]">1b</td>
                    <td className="px-3 py-2.5 text-[#3F3E39]">Input</td>
                    <td className="px-4 py-2.5 text-[#3F3E39]">1 = Right (+1), 0 = Left (-1); load strobe</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs text-[#161614]">instr_dist</td>
                    <td className="px-3 py-2.5 font-mono text-xs text-[#52504A]">16b</td>
                    <td className="px-3 py-2.5 text-[#3F3E39]">Input</td>
                    <td className="px-4 py-2.5 text-[#3F3E39]">Rotation distance loaded when idle</td>
                  </tr>
                  <tr className="bg-[#F7F5F0]">
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-[#2F4F35]">pos</td>
                    <td className="px-3 py-2.5 font-mono text-xs text-[#52504A]">7b</td>
                    <td className="px-3 py-2.5 font-medium text-[#161614]">Output Reg</td>
                    <td className="px-4 py-2.5 text-[#3F3E39]">Resets to 50; wraps 99↔0 without division</td>
                  </tr>
                  <tr className="bg-[#F7F5F0]">
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-[#2F4F35]">remaining_steps</td>
                    <td className="px-3 py-2.5 font-mono text-xs text-[#52504A]">16b</td>
                    <td className="px-3 py-2.5 font-medium text-[#161614]">Internal Reg</td>
                    <td className="px-4 py-2.5 text-[#3F3E39]">Loads instr_dist while idle; decrements 1/cycle</td>
                  </tr>
                  <tr className="bg-[#F7F5F0]">
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-[#2F4F35]">zero_count</td>
                    <td className="px-3 py-2.5 font-mono text-xs text-[#52504A]">32b</td>
                    <td className="px-3 py-2.5 font-medium text-[#161614]">Output Reg</td>
                    <td className="px-4 py-2.5 text-[#3F3E39]">Increments strictly when moving &amp; pos == 0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Real Hardcaml Code */}
      <section className="space-y-6">
        <SectionHeading
          numeral="γ"
          title="Synthesizable Hardcaml RTL"
          note="RTL/synthesizable_RTL.ml"
        />

        <CodeBlock
          title="Safe_dial Sequential Module"
          meta="OCaml · Hardcaml"
          code={`module Safe_dial = struct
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

    (* pos[6:0] resets to 50; single-cycle mux wrap 99 -> 0 (R) and 0 -> 99 (L) *)
    let pos = reg_fb ~width:7 ~clock:i.clk ~reset:i.reset
      ~reset_value:(Signal.of_int ~width:7 50) (fun _ ->
        mux2 moving
          (mux2 i.dir
            (mux2 (pos ==:. 99) (of_int ~width:7 0) (pos +:. 1))
            (mux2 (pos ==:. 0)  (of_int ~width:7 99) (pos -:. 1)))
          pos)
    in

    (* Guard prevents idle or reset cycles from double-counting zero *)
    let zero_hit = moving &: (pos ==:. 0) in
    let zero_count = reg_fb ~width:32 ~clock:i.clk ~reset:i.reset
      ~reset_value:(Signal.of_int ~width:32 0)
      (fun d -> mux2 zero_hit (d +:. 1) d)
    in
    { O.pos; zero_count }
end`}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: 'Zero-Hit Guard',
              detail:
                'Gating zero_hit with moving avoids spurious increments while the dial rests on 0 or initializes during reset.',
            },
            {
              title: 'Division-Free Wrap',
              detail:
                'Combinational comparators handle 99→0 and 0→99 transitions in one clock cycle with minimal LUT footprint.',
            },
            {
              title: 'Testbench & Reference',
              detail:
                'Verified with Cyclesim.With_interface, Hardcaml_waveterm waveform dumps (RTL/Testbench.ml), and a Python reference model in Python_Reference/.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="p-5 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-[#161614]">{card.title}</h3>
              <p className="text-[13px] leading-relaxed text-[#3F3E39]">{card.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ProjectShowcasePage({
  project,
  onNavigate,
}: ProjectShowcasePageProps) {
  const [copied, setCopied] = useState(false);

  const path = getProjectPath(project.id);
  const fullUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${path}` : path;

  useEffect(() => {
    setCopied(false);
  }, [project.id]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };

  const otherProjects = PROJECTS.filter((p) => p.id !== project.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F1EE] text-[#161614]">
      {/* Sticky standalone header suitable for direct resume visits */}
      <header className="sticky top-0 z-30 bg-[#F2F1EE]/92 backdrop-blur-sm border-b border-[#C7C1B5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3F3E39] hover:text-[#161614] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Portfolio</span>
            </a>
            <span aria-hidden="true" className="text-[#C7C1B5] hidden sm:inline">
              /
            </span>
            <span className="hidden sm:inline text-[13px] font-mono text-[#52504A] truncate">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#161614] bg-[#FAF9F7] border border-[#C7C1B5] rounded-lg hover:border-[#161614] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2F4F35]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Copy Demo Link</span>
                  <span className="sm:hidden">Copy URL</span>
                </>
              )}
            </button>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#2F4F35] rounded-lg hover:bg-[#161614] transition-colors whitespace-nowrap"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-14">
        {/* Editorial Hero Header */}
        <section className="space-y-7 pb-10 border-b border-[#C7C1B5]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#52504A]">
              <span className="font-semibold text-[#2F4F35]">{project.kind}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.name}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#52504A] hidden sm:inline">Other demos:</span>
              {otherProjects.map((other) => {
                const otherPath = getProjectPath(other.id);
                return (
                  <a
                    key={other.id}
                    href={otherPath}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigate(otherPath);
                    }}
                    className="font-medium text-[#3F3E39] hover:text-[#2F4F35] underline decoration-[#C7C1B5] underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    {other.title}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 max-w-4xl">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#161614] leading-[1.08]">
              {project.title}
            </h1>
            <p className="font-mono text-xs sm:text-sm text-[#2F4F35]">
              {project.subtitle}
            </p>
            <p className="text-base sm:text-[17.5px] leading-relaxed text-[#3F3E39] max-w-3xl">
              {project.architectureNotes?.overview ?? project.summary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
            <dl className="grid grid-cols-3 gap-6 sm:gap-10">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="text-xs text-[#52504A]">{m.label}</dt>
                  <dd className="font-mono text-base sm:text-lg font-semibold text-[#161614] mt-0.5 tabular-nums">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="text-xs font-mono text-[#52504A] max-w-md sm:text-right leading-relaxed">
              {project.stack.join(' · ')}
            </div>
          </div>
        </section>

        {/* Full-Page Embedded Interactive Demo */}
        <section className="space-y-5">
          <SectionHeading
            numeral="α"
            title="Interactive Demo"
            note={
              project.id === 'llm-rag'
                ? '5-node workflow · 3-gate verifier · benchmarks'
                : project.id === 'chess'
                  ? 'Live Alpha-Beta search & pruning simulator'
                  : 'Cycle-accurate Hardcaml dial & waveform trace'
            }
          />

          <div className="bg-white border border-[#C7C1B5] rounded-2xl p-5 sm:p-7 shadow-[0_14px_32px_-24px_rgba(22,36,24,0.2)]">
            {project.id === 'llm-rag' && <RagPipelineInspector />}
            {project.id === 'chess' && <ChessEngineDemo />}
            {project.id === 'fpga' && <FpgaSecretEntranceDemo />}
          </div>
        </section>

        {/* README-Backed Technical Deep Dive */}
        {project.id === 'llm-rag' && <LawscopeDeepDive />}
        {project.id === 'chess' && <ChessDeepDive />}
        {project.id === 'fpga' && <FpgaDeepDive />}

        {/* Bottom Navigation to Other Demos & Portfolio */}
        <section className="pt-8 border-t border-[#C7C1B5] space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-[#161614] flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-[#2F4F35]" />
              More Project Demos
            </h2>
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-xs font-medium text-[#2F4F35] hover:text-[#161614] transition-colors"
            >
              Back to full portfolio →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherProjects.map((other) => {
              const otherPath = getProjectPath(other.id);
              return (
                <a
                  key={other.id}
                  href={otherPath}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate(otherPath);
                  }}
                  className="group p-5 bg-[#FAF9F7] border border-[#C7C1B5] rounded-xl hover:border-[#2F4F35] transition-colors flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-[#2F4F35] mb-1">
                      {other.kind} · {other.status}
                    </p>
                    <p className="font-display text-lg font-bold text-[#161614] truncate">
                      {other.title}
                    </p>
                    <p className="text-xs text-[#52504A] mt-0.5 truncate">
                      {other.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#52504A] group-hover:text-[#2F4F35] group-hover:translate-x-0.5 transition-all shrink-0" />
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#C7C1B5] bg-[#EAE8E2]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#52504A]">
          <span className="font-mono">{PROFILE.name} · {path}</span>
          <div className="flex items-center gap-5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#161614] transition-colors"
              >
                Source Repository
              </a>
            )}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#161614] transition-colors"
            >
              Resume PDF
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#161614] transition-colors"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
