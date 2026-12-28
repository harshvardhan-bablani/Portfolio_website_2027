import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { RESEARCH_ITEM } from '../data/portfolioData';

const PAPER_PDF_PATH = '/assets/aistudio/paper_change_2_-_naman_goel_858d976d.pdf';

interface ResearchSectionProps {
  onOpenResearchDemo: () => void;
}

const METHODOLOGY_STEPS = [
  {
    index: '01',
    title: 'Hash-Frozen Sample',
    detail: '2,939 NSE sessions (2015–2026) · 93 SHA-256 events (91 entered, 82 single-sector) · 7,388 pairs',
  },
  {
    index: '02',
    title: 'Placebo & Cluster Audit',
    detail: 'BMP z = +5.71 over-rejects (33.4% on pseudo-events); event-clustered CAR = +0.028% [-1.07, +1.03]',
  },
  {
    index: '03',
    title: 'Friction & SEBI Controls',
    detail: '115 bps costs (29 bps fixed + 86 bps Amihud slippage) · 3/6 SEBI cases in top quintile (p = 0.099)',
  },
];

function EmpiricalFigurePlate() {
  /* Exact proportional coordinates based solely on verified paper figures */
  const fprPct = 33.4; // out of 100%
  // Scale return bars over [-2.4%, +1.2%] where 0% sits cleanly on axis
  const minVal = -2.4;
  const maxVal = 1.2;
  const span = maxVal - minVal;
  const toX = (val: number) => 56 + ((val - minVal) / span) * 292;
  const zeroX = toX(0);
  const netReturnX = toX(-1.72);
  const frictionLeftX = toX(-1.15);

  return (
    <figure className="h-full flex flex-col justify-between bg-[#F3EFE6] border border-[#C9C0AD] rounded-[3px] p-5 sm:p-6">
      <div className="space-y-5">
        {/* Plate header */}
        <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#D2C9B6]">
          <span className="font-greek italic text-[15px] font-semibold text-[#1D3521]">
            Figure 1
          </span>
          <span className="text-[11px] font-mono text-[#5D574A] tracking-wide">
            Empirical Audit Summary
          </span>
        </div>

        {/* Visual A: False-Positive Rate Proportion Bar */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-medium text-[#2A2C27]">
              Pseudo-Event |BMP| &gt; 1.96 Rate
            </span>
            <span className="font-mono font-semibold text-[#8C342B] tabular-nums">
              33.4% <span className="font-normal text-[#635D4F]">(vs 5% nom.)</span>
            </span>
          </div>
          <svg
            viewBox="0 0 360 36"
            className="w-full h-auto block"
            aria-label="False-positive rate proportion bar showing 33.4 percent"
          >
            {/* Full 100% track */}
            <rect
              x="0"
              y="6"
              width="360"
              height="16"
              rx="1.5"
              fill="#E3DCCB"
              stroke="#BEB39C"
              strokeWidth="0.9"
            />
            {/* Exact 33.4% flagged portion */}
            <rect
              x="0"
              y="6"
              width={360 * (fprPct / 100)}
              height="16"
              rx="1.5"
              fill="#9A3E33"
            />
            {/* Clean hatching over flagged false-positive segment */}
            <line x1="20" y1="6" x2="8" y2="22" stroke="#F8E7E4" strokeWidth="1" opacity="0.3" />
            <line x1="46" y1="6" x2="34" y2="22" stroke="#F8E7E4" strokeWidth="1" opacity="0.3" />
            <line x1="72" y1="6" x2="60" y2="22" stroke="#F8E7E4" strokeWidth="1" opacity="0.3" />
            <line x1="98" y1="6" x2="86" y2="22" stroke="#F8E7E4" strokeWidth="1" opacity="0.3" />
            {/* Scale ticks */}
            <text x="0" y="34" fill="#635D4F" fontSize="9.5" fontFamily="var(--font-mono)">0%</text>
            <text
              x={360 * (fprPct / 100)}
              y="34"
              textAnchor="middle"
              fill="#8C342B"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              33.4%
            </text>
            <text x="360" y="34" textAnchor="end" fill="#635D4F" fontSize="9.5" fontFamily="var(--font-mono)">100%</text>
          </svg>
        </div>

        {/* Visual B: Net Excess Return vs 115 bps Friction Drag */}
        <div className="space-y-2 pt-1">
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-medium text-[#2A2C27]">
              Track A Net Excess &amp; Friction
            </span>
            <span className="font-mono font-semibold text-[#8C342B] tabular-nums">
              -1.72% <span className="font-normal text-[#635D4F]">[-2.15, -1.15]</span>
            </span>
          </div>
          <svg
            viewBox="0 0 360 98"
            className="w-full h-auto block"
            aria-label="Chart comparing 115 bps friction drag and minus 1.72 percent net excess return against zero baseline"
          >
            {/* Subtle vertical guide grid */}
            <line x1={toX(-2)} y1="8" x2={toX(-2)} y2="74" stroke="#DDD5C2" strokeWidth="0.9" strokeDasharray="2 3" />
            <line x1={toX(-1)} y1="8" x2={toX(-1)} y2="74" stroke="#DDD5C2" strokeWidth="0.9" strokeDasharray="2 3" />
            <line x1={toX(1)} y1="8" x2={toX(1)} y2="74" stroke="#DDD5C2" strokeWidth="0.9" strokeDasharray="2 3" />

            {/* Positive region tint (unreached alpha zone) */}
            <rect
              x={zeroX}
              y="8"
              width={toX(1.2) - zeroX}
              height="66"
              fill="#2F4F35"
              fillOpacity="0.06"
            />

            {/* Zero baseline */}
            <line x1={zeroX} y1="6" x2={zeroX} y2="76" stroke="#243B28" strokeWidth="1.4" />

            {/* Bar 1: Indian Cash-Equity Friction (-115 bps = -1.15%) */}
            <text x="2" y="29" fill="#4A463C" fontSize="9.5" fontFamily="var(--font-mono)">Friction</text>
            <rect
              x={frictionLeftX}
              y="18"
              width={zeroX - frictionLeftX}
              height="15"
              rx="1"
              fill="#B38A42"
            />
            <text
              x={frictionLeftX - 5}
              y="29"
              textAnchor="end"
              fill="#7A5D24"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              -115 bps
            </text>

            {/* Bar 2: Net Excess Return (-1.72%) */}
            <text x="2" y="59" fill="#4A463C" fontSize="9.5" fontFamily="var(--font-mono)">Net Ret.</text>
            <rect
              x={netReturnX}
              y="48"
              width={zeroX - netReturnX}
              height="15"
              rx="1"
              fill="#9A3E33"
            />
            <text
              x={netReturnX - 5}
              y="59"
              textAnchor="end"
              fill="#8C342B"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              -1.72%
            </text>

            {/* Bottom axis line */}
            <line x1="56" y1="76" x2="348" y2="76" stroke="#ACA08A" strokeWidth="1" />
            <text x={toX(-2)} y="90" textAnchor="middle" fill="#635D4F" fontSize="9" fontFamily="var(--font-mono)">-2%</text>
            <text x={toX(-1)} y="90" textAnchor="middle" fill="#635D4F" fontSize="9" fontFamily="var(--font-mono)">-1%</text>
            <text x={zeroX} y="90" textAnchor="middle" fill="#1E3A24" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)">0%</text>
            <text x={toX(1)} y="90" textAnchor="middle" fill="#635D4F" fontSize="9" fontFamily="var(--font-mono)">+1%</text>
          </svg>
        </div>

        {/* Hairline 2×2 Quantitative Ledger */}
        <dl className="grid grid-cols-2 border-y border-[#CFC6B3]">
          {RESEARCH_ITEM.metrics.map((m, idx) => {
            const isNegativeFinding = idx >= 2;
            const isLeftCol = idx % 2 === 0;
            return (
              <div
                key={m.label}
                className={`py-3 ${isLeftCol ? 'pr-3 border-r border-[#CFC6B3]' : 'pl-3'} ${
                  idx >= 2 ? 'border-t border-[#CFC6B3]' : ''
                }`}
              >
                <dt className="text-[11px] font-medium text-[#5A5447]">
                  {m.label}
                </dt>
                <dd
                  className={`mt-0.5 font-display text-xl sm:text-[1.35rem] font-bold tabular-nums leading-tight ${
                    isNegativeFinding ? 'text-[#8C342B]' : 'text-[#18291B]'
                  }`}
                >
                  {m.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>

      <figcaption className="pt-4 font-greek italic text-[13.5px] leading-snug text-[#5A5447]">
        Verified empirical results: 38.2% real vs. 33.4% pseudo-event rejection at |BMP| &gt; 1.96; Track A loses 1.72% trade-weighted (-1.63% event-equal) across 7 event clusters.
      </figcaption>
    </figure>
  );
}

export function ResearchSection({ onOpenResearchDemo }: ResearchSectionProps) {
  return (
    <section id="research" className="py-16 sm:py-20 bg-[#F2F1EE]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-7">
        {/* Clean corner section heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161614]">
            <span className="font-greek italic text-[#2F4F35] mr-2 font-semibold">
              δ.
            </span>
            Research
          </h2>
          <span className="text-[13px] font-mono text-[#52504A]">
            {RESEARCH_ITEM.status}
          </span>
        </div>

        {/* Double-Framed Working Paper Monograph Broadsheet */}
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#FCFBF7] border border-[#B7AC96] rounded-[3px] p-2 sm:p-2.5 shadow-[0_14px_34px_-24px_rgba(24,22,16,0.35)]"
        >
          {/* Recessed inner classical folio frame */}
          <div className="border border-[#D8CEBB] rounded-[2px] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Paper Title, Thesis & Methodology */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
              <div className="space-y-4">
                <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#5A5447]">
                  Quantitative Event Study
                  <span aria-hidden="true" className="mx-2 text-[#B2A791]">
                    ·
                  </span>
                  Indian Equities (NSE)
                </p>

                <div className="space-y-1.5">
                  <h3 className="font-greek font-semibold text-[2rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.01em] text-[#141915]">
                    {RESEARCH_ITEM.title}
                  </h3>
                  <p className="font-greek italic text-[1.15rem] sm:text-[1.28rem] text-[#3F5242]">
                    A Quantitative Event Study
                  </p>
                </div>

                {/* Antique brass hairline divider */}
                <div aria-hidden="true" className="flex items-center gap-3 pt-1">
                  <span className="h-[1.5px] w-14 bg-[#B2924C]" />
                  <span className="h-[1px] flex-1 bg-[#DDD4C1]" />
                </div>

                <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#302F2A] max-w-[60ch]">
                  Point-in-time audit across{' '}
                  <strong className="font-semibold text-[#161814]">2,939 NSE sessions</strong>{' '}
                  (2015–2026) and{' '}
                  <strong className="font-semibold text-[#161814]">93 hash-frozen policy events</strong>{' '}
                  showing that pooled pre-announcement volume and delivery are indistinguishable from ordinary trading days, and no tested strategy survives{' '}
                  <strong className="font-semibold text-[#161814]">115 bps</strong> Indian cash-equity friction.
                </p>
              </div>

              {/* Crisp 3-row methodology ledger */}
              <div className="divide-y divide-[#DDD5C4] border-y border-[#DDD5C4]">
                {METHODOLOGY_STEPS.map((step) => (
                  <div
                    key={step.index}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                  >
                    <div className="flex items-baseline gap-2.5 sm:w-52 shrink-0">
                      <span className="font-mono text-[11px] font-semibold text-[#8A703A] tabular-nums">
                        {step.index}.
                      </span>
                      <span className="text-[13.5px] font-semibold text-[#161814]">
                        {step.title}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[#4C4941] sm:pl-2 leading-snug">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clean bottom footer row: stack metadata + actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs font-mono text-[#5B5548]">
                  {RESEARCH_ITEM.stack.slice(0, 4).join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={PAPER_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#1C3520] bg-[#F3EFE6] border border-[#B7AC96] rounded-[4px] hover:border-[#1C3520] hover:bg-[#EAE4D7] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Read Paper</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenResearchDemo}
                    className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#FCFBF7] bg-[#1C3520] rounded-[4px] hover:bg-[#2A4D30] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#234329] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFBF7]"
                  >
                    <span>Explore Audit</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Engraved Empirical Summary Figure */}
            <div className="lg:col-span-5">
              <EmpiricalFigurePlate />
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
