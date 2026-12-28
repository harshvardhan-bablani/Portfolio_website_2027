import { useState } from 'react';
import { CheckCircle2, ShieldAlert, ArrowRight } from 'lucide-react';

type LawscopeTab = 'workflow' | 'verifier' | 'benchmarks';

interface WorkflowNode {
  step: string;
  title: string;
  tools: string;
  detail: string;
  contract: string;
}

const WORKFLOW_NODES: WorkflowNode[] = [
  {
    step: '01',
    title: 'Temporal Scope',
    tools: '593-row IPC↔BNS Concordance',
    detail:
      'Pins the matter to an exact incident date and resolves statutory queries across the 1 July 2024 IPC/CrPC/IEA → BNS/BNSS/BSA transition.',
    contract: 'Query + incident_date → In-Force Statute Map',
  },
  {
    step: '02',
    title: 'Hybrid Retrieval',
    tools: 'BM25 · ChromaDB · Graph · CrossEncoder',
    detail:
      'Combines lexical BM25 and dense RRF retrieval over 6,106 chunks (1,105 statute cards, 120 SC judgments, 4 case files), expanded via a 1-hop citation graph and reranked.',
    contract: 'Scoped Query → Reranked Top-K Evidence Chunks',
  },
  {
    step: '03',
    title: 'Conflict Detection',
    tools: 'Temporal Metadata Checks',
    detail:
      'Identifies cross-regime discrepancies between legacy IPC/CrPC/IEA rules and post-July-2024 BNS/BNSS/BSA enactments before generation.',
    contract: 'Evidence Set → Conflict Flags & Regime Notes',
  },
  {
    step: '04',
    title: 'Drafting',
    tools: 'Injectable Extractive / LLM Drafter',
    detail:
      'Generates structured legal responses with character-offset citation spans, backed by SQLite checkpointing and thread history.',
    contract: 'Evidence + Flags → Cited Draft Claims',
  },
  {
    step: '05',
    title: '3-Gate Verification',
    tools: 'Zero-LLM · 1 Bounded Retry',
    detail:
      'Runs deterministic scope, temporal-validity, and exact character-span verification. Triggers one bounded retry loop on structured failure codes.',
    contract: 'Draft Claims → VERIFIED | Failure Code',
  },
];

interface VerifierCase {
  id: string;
  label: string;
  code: 'VERIFIED' | 'ACCESS_DENIED' | 'OUT_OF_FORCE' | 'OFFSET_MISMATCH' | 'QUOTE_NOT_FOUND';
  passedGate: number; // 1, 2, 3 (3 = passed all when code === VERIFIED)
  incidentDate: string;
  source: string;
  claim: string;
  reason: string;
}

const VERIFIER_CASES: VerifierCase[] = [
  {
    id: 'ok',
    label: 'Valid Claim',
    code: 'VERIFIED',
    passedGate: 3,
    incidentDate: '2024-09-12',
    source: 'BNS §103(1) · Matter M-104',
    claim: 'Exact quoted span matches source.text[start:end] verbatim.',
    reason: 'In-scope matter, in force on 2024-09-12, exact character-span match confirmed.',
  },
  {
    id: 'access',
    label: 'Wrong Matter',
    code: 'ACCESS_DENIED',
    passedGate: 0,
    incidentDate: '2024-09-12',
    source: 'Case File M-209 (Private)',
    claim: 'Citation points to a document outside active matter M-104.',
    reason: 'Gate 1 blocked: source missing or outside caller matter-access scope.',
  },
  {
    id: 'force',
    label: 'Out-of-Force Statute',
    code: 'OUT_OF_FORCE',
    passedGate: 1,
    incidentDate: '2024-03-18',
    source: 'BNS §318(4) (eff. 2024-07-01)',
    claim: 'Applies post-transition BNS clause to a pre-July-2024 incident.',
    reason: 'Gate 2 blocked: statute not yet in force on incident date 2024-03-18.',
  },
  {
    id: 'offset',
    label: 'Shifted Span',
    code: 'OFFSET_MISMATCH',
    passedGate: 2,
    incidentDate: '2024-09-12',
    source: 'SC Judgment #44 · Matter M-104',
    claim: 'Quote exists elsewhere in the document, not at [start:end].',
    reason: 'Gate 3 blocked: exact character offsets fail containment check.',
  },
  {
    id: 'missing',
    label: 'Hallucinated Quote',
    code: 'QUOTE_NOT_FOUND',
    passedGate: 2,
    incidentDate: '2024-09-12',
    source: 'IPC §420 · Matter M-104',
    claim: 'Paraphrased sentence presented as verbatim statutory text.',
    reason: 'Gate 3 blocked: quoted string does not exist anywhere in source text.',
  },
];

const BENCHMARKS = [
  {
    name: 'Dense-only',
    hit5: 0.95,
    recall5: 0.921,
    mrr: 0.883,
    latencyMs: 20.3,
  },
  {
    name: 'Hybrid BM25 + Dense RRF',
    hit5: 0.95,
    recall5: 0.95,
    mrr: 0.871,
    latencyMs: 30.6,
  },
  {
    name: 'Hybrid + 1-Hop Graph + CrossEncoder',
    hit5: 1.0,
    recall5: 0.983,
    mrr: 0.925,
    latencyMs: 570.6,
    best: true,
  },
];

export function RagPipelineInspector() {
  const [tab, setTab] = useState<LawscopeTab>('workflow');
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);
  const [selectedCaseId, setSelectedCaseId] = useState<string>('ok');

  const node = WORKFLOW_NODES[selectedNodeIdx] ?? WORKFLOW_NODES[0];
  const activeCase = VERIFIER_CASES.find((c) => c.id === selectedCaseId) ?? VERIFIER_CASES[0];

  const gates = [
    { num: 1, title: 'Existence & Matter Scope' },
    { num: 2, title: 'Metadata & Temporal Validity' },
    { num: 3, title: 'Exact Char-Span Containment' },
  ];

  return (
    <div className="space-y-5">
      {/* Top tab strip + corpus summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D2CFC7]">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'workflow' as const, label: '5-Node LangGraph' },
            { id: 'verifier' as const, label: '3-Gate Citation Verifier' },
            { id: 'benchmarks' as const, label: '40-Query Benchmarks' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'bg-[#161614] text-white'
                  : 'bg-[#F2F1EE] text-[#3F3E39] hover:text-[#161614]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono tabular-nums text-[#52504A]">
          1,229 docs · 6,106 chunks · 593-row concordance
        </span>
      </div>

      {/* Tab 1: 5-Node LangGraph Workflow */}
      {tab === 'workflow' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-5 border border-[#D2CFC7] rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#D2CFC7]">
            {WORKFLOW_NODES.map((item, idx) => {
              const isActive = idx === selectedNodeIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedNodeIdx(idx)}
                  className={`p-3.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#161614] text-white'
                      : 'bg-[#F2F1EE] text-[#161614] hover:bg-white'
                  }`}
                >
                  <span
                    className={`text-[11px] font-mono font-semibold ${
                      isActive ? 'text-[#B9CEBC]' : 'text-[#2F4F35]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <p className="font-sans text-[13.5px] font-semibold mt-1 leading-snug">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl p-5 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-xs font-mono font-medium text-[#2F4F35]">{node.tools}</p>
              <h4 className="font-display text-xl font-bold tracking-tight text-[#161614]">
                {node.step}. {node.title}
              </h4>
              <p className="text-[14.5px] leading-relaxed text-[#3F3E39]">{node.detail}</p>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#D2CFC7] rounded-lg p-4 space-y-1.5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#52504A]">
                Node Contract
              </p>
              <p className="text-[13px] font-mono text-[#161614] break-words">{node.contract}</p>
            </div>
          </div>

          {/* Real Corpus & Engineering Strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Statute Cards', value: '1,105' },
              { label: 'SC Judgments', value: '120 + 4 files' },
              { label: 'FastAPI Service', value: '7 core + 1 helper' },
              { label: 'Test Suite / CI', value: '144 / 117 lean' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-3.5 bg-[#FAF9F7] border border-[#D2CFC7] rounded-xl"
              >
                <dt className="text-xs text-[#52504A]">{stat.label}</dt>
                <dd className="text-sm font-mono font-semibold tabular-nums text-[#161614] mt-0.5">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Tab 2: Zero-LLM Three-Gate Citation Verifier */}
      {tab === 'verifier' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {VERIFIER_CASES.map((c) => {
              const isSelected = c.id === activeCase.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCaseId(c.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? c.code === 'VERIFIED'
                        ? 'bg-[#2F4F35] text-white border-[#2F4F35]'
                        : 'bg-[#8C342B] text-white border-[#8C342B]'
                      : 'bg-[#F2F1EE] text-[#3F3E39] border-[#D2CFC7] hover:text-[#161614]'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          {/* Visual 3-Gate Flow */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {gates.map((g, idx) => {
              const isPass = activeCase.code === 'VERIFIED' || activeCase.passedGate >= g.num;
              const isFailedHere =
                activeCase.code !== 'VERIFIED' && activeCase.passedGate + 1 === g.num;
              const isSkipped =
                activeCase.code !== 'VERIFIED' && activeCase.passedGate + 1 < g.num;

              return (
                <div
                  key={g.num}
                  className={`relative p-4 rounded-xl border transition-colors ${
                    isFailedHere
                      ? 'bg-[#FBEFEE] border-[#C9857E]'
                      : isPass
                        ? 'bg-[#EFF5F0] border-[#8FB094]'
                        : 'bg-[#F4F3F0] border-[#D2CFC7] opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                    <span className="font-semibold text-[#3F3E39]">GATE {g.num}</span>
                    {isFailedHere ? (
                      <span className="text-[#8C342B] font-semibold">FAILED</span>
                    ) : isPass ? (
                      <span className="text-[#2F4F35] font-semibold">PASS</span>
                    ) : (
                      <span className="text-[#68665E]">SKIPPED</span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#161614]">{g.title}</p>
                  {idx < 2 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C897F] z-10"
                    />
                  )}
                  {isSkipped && (
                    <p className="text-[11px] text-[#68665E] mt-1">Short-circuited earlier</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-[#161614] text-[#E6E5E0] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="text-[#9A9A94]">Incident: {activeCase.incidentDate}</span>
                <span aria-hidden="true" className="text-[#52504A]">·</span>
                <span className="text-[#C8D7C9]">{activeCase.source}</span>
              </div>
              <p className="text-sm text-white">{activeCase.claim}</p>
              <p className="text-xs text-[#B5B3AB]">{activeCase.reason}</p>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md font-mono text-xs font-semibold shrink-0 whitespace-nowrap ${
                activeCase.code === 'VERIFIED'
                  ? 'bg-[#2F4F35] text-white'
                  : 'bg-[#8C342B] text-white'
              }`}
            >
              {activeCase.code === 'VERIFIED' ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <ShieldAlert className="w-4 h-4" />
              )}
              <span>{activeCase.code}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: 40-Query Golden Set Retrieval Benchmarks */}
      {tab === 'benchmarks' && (
        <div className="space-y-4">
          <div className="p-5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#D2CFC7]">
              <h4 className="font-sans text-xs font-semibold text-[#161614]">
                Retrieval Evaluation on 40-Query Golden Set
              </h4>
              <span className="text-[11px] font-mono text-[#52504A]">
                Median latency: 20.3 ms → 30.6 ms → 570.6 ms
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#D2CFC7] text-[#52504A] font-mono">
                    <th className="pb-2 font-medium">Configuration</th>
                    <th className="pb-2 font-medium text-right">Hit@5</th>
                    <th className="pb-2 font-medium text-right">Recall@5</th>
                    <th className="pb-2 font-medium text-right">MRR</th>
                    <th className="pb-2 font-medium text-right">Latency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD9CE]">
                  {BENCHMARKS.map((row) => (
                    <tr key={row.name}>
                      <td className="py-3 font-medium text-[#161614]">
                        {row.name}
                        {row.best && (
                          <span className="ml-2 font-mono text-[10px] text-[#2F4F35] font-semibold">
                            SELECTED
                          </span>
                        )}
                      </td>
                      <td
                        className={`py-3 text-right font-mono tabular-nums font-semibold ${
                          row.best ? 'text-[#2F4F35]' : 'text-[#161614]'
                        }`}
                      >
                        {row.hit5.toFixed(3)}
                      </td>
                      <td className="py-3 text-right font-mono tabular-nums text-[#3F3E39]">
                        {row.recall5 !== null ? row.recall5.toFixed(3) : '—'}
                      </td>
                      <td
                        className={`py-3 text-right font-mono tabular-nums font-semibold ${
                          row.best ? 'text-[#2F4F35]' : 'text-[#161614]'
                        }`}
                      >
                        {row.mrr.toFixed(3)}
                      </td>
                      <td className="py-3 text-right font-mono tabular-nums text-[#52504A]">
                        {row.latencyMs !== null ? `${row.latencyMs.toFixed(1)} ms` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Proportional MRR bar comparison */}
            <div className="space-y-2.5 pt-2 border-t border-[#D2CFC7]">
              <p className="text-[11px] font-mono text-[#52504A]">MRR Comparison</p>
              {BENCHMARKS.map((row) => (
                <div key={`bar-${row.name}`} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#3F3E39]">{row.name}</span>
                    <span className="font-mono font-semibold tabular-nums text-[#161614]">
                      {row.mrr.toFixed(3)}
                    </span>
                  </div>
                  <div className="h-2 bg-white border border-[#D2CFC7] rounded-xs overflow-hidden">
                    <div
                      className={row.best ? 'h-full bg-[#2F4F35]' : 'h-full bg-[#7A776F]'}
                      style={{ width: `${row.mrr * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-[#FAF9F7] border border-[#D2CFC7] rounded-xl text-xs text-[#3F3E39] leading-relaxed">
            <strong className="text-[#161614]">Production &amp; CI architecture:</strong> Shipped as a FastAPI service (7 core routes including SSE streaming research and background ingestion with matter-scoped job polling, plus 1 helper route for UI sources) and a thin HTTP-only Streamlit UI. Models: <code className="font-mono text-[11px]">BAAI/bge-small-en-v1.5</code> &amp; <code className="font-mono text-[11px]">BAAI/bge-reranker-base</code>. Clean CI runs <span className="font-mono font-semibold text-[#2F4F35]">117 passed tests</span> with 11 lightweight dependencies via lazy imports.
          </div>
        </div>
      )}
    </div>
  );
}
