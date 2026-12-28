import { useState } from 'react';
import { FileText } from 'lucide-react';

type AuditView = 'placebo' | 'backtest' | 'severity' | 'controls';

const PAPER_PDF_PATH = '/assets/aistudio/paper_change_2_-_naman_goel_858d976d.pdf';

const TABS: { id: AuditView; label: string }[] = [
  { id: 'placebo', label: 'Inference & Placebo' },
  { id: 'backtest', label: 'Backtest & 115 bps' },
  { id: 'severity', label: 'Severity & Reversal' },
  { id: 'controls', label: 'SEBI Controls & Power' },
];

const PLACEBO_ROWS = [
  { name: 'Volume z (20-day)', diff: '+0.083', ci: '[-0.062, +0.223]', gt0: '51.6%' },
  { name: 'Delivery surge (ratio)', diff: '-0.018', ci: '[-0.046, +0.009]', gt0: '45.1%' },
  { name: 'VWAP drift', diff: '-0.009', ci: '[-0.040, +0.022]', gt0: '44.0%' },
  { name: 'Liquidity improvement', diff: '-0.014', ci: '[-0.125, +0.099]', gt0: '51.6%' },
];

const SEVERITY_ROWS = [
  { tier: 'High', pairs: '2,512', events: '87', stockMean: '-0.096%', ci: '[-0.89, +0.83]', eventEq: '+0.098%' },
  { tier: 'Mid', pairs: '2,423', events: '74', stockMean: '+0.462%', ci: '[-0.06, +1.18]', eventEq: '+0.681%' },
  { tier: 'Low', pairs: '2,449', events: '88', stockMean: '+0.419%', ci: '[-0.37, +1.31]', eventEq: '+0.918%' },
];

const SEBI_CASES = [
  { name: 'IEX', score: 0.93, topQuintile: true, note: 'SEBI interim order (Oct 2025)' },
  { name: 'Aptech', score: 0.88, topQuintile: true, note: 'SEBI settlement order (Jul 2021)' },
  { name: 'Future Retail', score: 0.81, topQuintile: true, note: 'Order set aside on appeal' },
  { name: 'HDFC Bank', score: 0.27, topQuintile: false, note: 'WhatsApp leak directions (2018)' },
  { name: 'Biocon', score: 0.25, topQuintile: false, note: 'SEBI order (Jul 2022)' },
  { name: 'Infosys', score: 0.16, topQuintile: false, note: 'Confirmatory order (Sep 2021)' },
];

const COST_STACK = [
  { label: 'Brokerage', bps: 6, color: '#6E7C64' },
  { label: 'STT', bps: 20, color: '#B38A42' },
  { label: 'Exchange / SEBI / GST / Stamp', bps: 3, color: '#4A5546' },
  { label: 'Amihud-Scaled Slippage', bps: 86, color: '#9A3E33' },
];

export function NseStudyExplorer() {
  const [view, setView] = useState<AuditView>('placebo');

  return (
    <div className="space-y-6">
      {/* Header tabs + Read full PDF */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D2CFC7]">
        <div className="flex flex-wrap gap-1.5">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === item.id
                  ? 'bg-[#161614] text-white'
                  : 'bg-[#F2F1EE] text-[#3F3E39] hover:text-[#161614]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <a
          href={PAPER_PDF_PATH}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C3520] bg-[#F3EFE6] border border-[#C9C0AD] rounded-lg hover:border-[#1C3520] transition-colors whitespace-nowrap shrink-0"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Full Paper (6 pp. PDF)</span>
        </a>
      </div>

      {/* Tab 1: Inference & Placebo (Tables I & IV) */}
      {view === 'placebo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#52504A] mb-1">
                Table I · Event-Window CAR [T₀, T₀+5]
              </p>
              <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#161614]">
                Pair-level BMP over-rejects ordinary days at 33.4%.
              </h4>
              <p className="text-sm leading-relaxed text-[#3F3E39] mt-2">
                Across 91 analyzed events (82 single-sector, 1 multi-sector, 8 market-wide), naive pair-level BMP gives{' '}
                <span className="font-mono font-semibold text-[#161614]">z = +5.71</span>{' '}
                (p = 1.2×10⁻⁸), treating 7,388 correlated pairs as independent. Event-clustered inference yields a mean CAR of{' '}
                <span className="font-mono font-semibold text-[#161614]">+0.028%</span>{' '}
                [-1.07, +1.03]—indistinguishable from zero.
              </p>
            </div>

            <div className="p-4 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#161614]">Real Events |BMP| &gt; 1.96</span>
                <span className="font-mono font-semibold tabular-nums text-[#161614]">38.2% (34/89)</span>
              </div>
              <div className="h-2.5 bg-white border border-[#D2CFC7] rounded-sm overflow-hidden">
                <div className="h-full bg-[#161614]" style={{ width: '38.2%' }} />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-medium text-[#8C342B]">Matched Pseudo-Events |BMP| &gt; 1.96</span>
                <span className="font-mono font-semibold tabular-nums text-[#8C342B]">33.4% (vs 5% nom.)</span>
              </div>
              <div className="h-2.5 bg-white border border-[#D2CFC7] rounded-sm overflow-hidden">
                <div className="h-full bg-[#9A3E33]" style={{ width: '33.4%' }} />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-medium text-[#2F4F35]">Kolari–Pynnönen |KP| &gt; 1.96</span>
                <span className="font-mono font-semibold tabular-nums text-[#2F4F35]">13.5% (12/89)</span>
              </div>
              <div className="h-2.5 bg-white border border-[#D2CFC7] rounded-sm overflow-hidden">
                <div className="h-full bg-[#2F4F35]" style={{ width: '13.5%' }} />
              </div>
            </div>

            <p className="text-xs text-[#52504A] leading-relaxed">
              Two-sided reaction: <strong className="text-[#161614]">53/82 (65%)</strong> of single-sector events move more than 2% over six sessions (44 up, 38 down, 5 outside ±10%), so winners and losers offset in the pooled average.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl p-5 space-y-4">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#D2CFC7]">
              <h5 className="font-sans text-xs font-semibold text-[#161614]">
                Table IV · Real Minus Placebo (91 Events)
              </h5>
              <span className="text-[11px] font-mono text-[#52504A]">All CIs include 0</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#D2CFC7] text-[#52504A] font-mono">
                    <th className="pb-2 font-medium">Component</th>
                    <th className="pb-2 font-medium text-right">Mean Diff</th>
                    <th className="pb-2 font-medium text-right">95% CI</th>
                    <th className="pb-2 font-medium text-right">&gt; 0</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD9CE]">
                  {PLACEBO_ROWS.map((r) => (
                    <tr key={r.name}>
                      <td className="py-2.5 font-medium text-[#161614]">{r.name}</td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#161614]">
                        {r.diff}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#52504A]">
                        {r.ci}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#3F3E39]">
                        {r.gt0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-white border border-[#D2CFC7] rounded-lg text-xs text-[#3F3E39] leading-relaxed">
              <strong className="text-[#161614]">Tail checks:</strong> Volume exceeds the 95th percentile in{' '}
              <span className="font-mono">12/91</span> events (p = 0.009), but drops to{' '}
              <span className="font-mono">4/91</span> (adj. diff <span className="font-mono">-0.032</span>) after subtracting market-wide volume. Delivery sits in both tails (<span className="font-mono">13</span> high, <span className="font-mono">12</span> low).
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Backtest & 115 bps Friction (Table III) */}
      {view === 'backtest' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl p-5 space-y-4">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#D2CFC7]">
              <h5 className="font-sans text-xs font-semibold text-[#161614]">
                Table III · Backtest Results (After Indian Cash-Equity Costs)
              </h5>
              <span className="text-[11px] font-mono text-[#8C342B]">Seed 42 · 20k Webb boot</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#D2CFC7] text-[#52504A] font-mono">
                    <th className="pb-2 font-medium">Metric</th>
                    <th className="pb-2 font-medium text-right">Track A (Tradable)</th>
                    <th className="pb-2 font-medium text-right">Track B (Info Content)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD9CE]">
                  {[
                    ['Trades / events', '33 / 7', '455 / 46'],
                    ['Mean gross return', '-0.587%', '+1.165%'],
                    ['Mean net return', '-1.739%', '+0.005%'],
                    ['Trade-weighted excess', '-1.717%', '-0.206%'],
                    ['95% CI (trade-weighted)', '[-2.15, -1.15]', '[-1.01, +0.67]'],
                    ['Event-equal excess', '-1.627%', '+0.027%'],
                    ['Hit rate', '27.3%', '44.4%'],
                    ['Mean round-trip cost', '115 bps', '116 bps'],
                    ['Half-slippage excess', '-1.148%', '+0.368%'],
                  ].map(([metric, a, b]) => (
                    <tr key={metric}>
                      <td className="py-2 font-medium text-[#161614]">{metric}</td>
                      <td className="py-2 text-right font-mono tabular-nums text-[#8C342B] font-semibold">
                        {a}
                      </td>
                      <td className="py-2 text-right font-mono tabular-nums text-[#3F3E39]">
                        {b}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl space-y-3.5">
              <div className="flex items-baseline justify-between text-xs pb-2 border-b border-[#D2CFC7]">
                <span className="font-semibold text-[#161614]">Track A Cost Stack</span>
                <span className="font-mono font-semibold text-[#8C342B]">115 bps round-trip</span>
              </div>

              {/* Stacked proportional bar */}
              <div className="h-5 w-full flex rounded-xs overflow-hidden border border-[#C9C0AD]">
                {COST_STACK.map((c) => (
                  <div
                    key={c.label}
                    title={`${c.label}: ${c.bps} bps`}
                    style={{ width: `${(c.bps / 115) * 100}%`, backgroundColor: c.color }}
                  />
                ))}
              </div>

              <div className="space-y-2 pt-1">
                {COST_STACK.map((c) => (
                  <div key={c.label} className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 text-[#3F3E39]">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: c.color }}
                      />
                      {c.label}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#161614]">
                      {c.bps} bps
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-white border border-[#D2CFC7] rounded-xl text-xs text-[#3F3E39] leading-relaxed">
              <strong className="text-[#161614]">Not just a cost artefact:</strong> Track A is already{' '}
              <span className="font-mono font-semibold text-[#8C342B]">-0.59% gross</span> before fees. Every one of the 7 event means is negative (<span className="font-mono">p = 0.016</span> sign-flip; Webb bootstrap <span className="font-mono">p = 0.004</span>; leave-one-out range <span className="font-mono">-1.76%</span> to <span className="font-mono">-1.44%</span>).
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Severity Ladder & Reversal (Table II & Figure 2) */}
      {view === 'severity' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl p-5 space-y-4">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#D2CFC7]">
              <h5 className="font-sans text-xs font-semibold text-[#161614]">
                Table II · Severity Ladder (7,384 Pairs, 89 Events)
              </h5>
              <span className="text-[11px] font-mono text-[#52504A]">2016–2019 cuts</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#D2CFC7] text-[#52504A] font-mono">
                    <th className="pb-2 font-medium">Severity</th>
                    <th className="pb-2 font-medium text-right">Pairs / Ev.</th>
                    <th className="pb-2 font-medium text-right">Stock Mean</th>
                    <th className="pb-2 font-medium text-right">95% CI</th>
                    <th className="pb-2 font-medium text-right">Ev.-Eq.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD9CE]">
                  {SEVERITY_ROWS.map((r) => (
                    <tr key={r.tier}>
                      <td className="py-2.5 font-semibold text-[#161614]">{r.tier}</td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#52504A]">
                        {r.pairs} / {r.events}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#161614]">
                        {r.stockMean}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#52504A]">
                        {r.ci}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-[#2F4F35]">
                        {r.eventEq}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-[#52504A] leading-relaxed">
              Within-event information coefficient (IC) is{' '}
              <span className="font-mono text-[#161614]">-0.039 [-0.130, +0.049]</span> across 55 events, with only 44.9% positive ICs. High-minus-Low spreads include zero in both stock-level and event-equal tests.
            </p>
          </div>

          <div className="lg:col-span-6 p-5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl space-y-4">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#D2CFC7]">
              <h5 className="font-sans text-xs font-semibold text-[#161614]">
                Figure 2 · High-Severity Run-Up &amp; Reversal
              </h5>
              <span className="text-[11px] font-mono text-[#52504A]">Stock-level (pair-weighted)</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-[#161614]">Pre-window [T₀−60, T₀−1]</span>
                  <span className="font-mono font-semibold text-[#2F4F35]">+3.71% [+1.49, +5.68]</span>
                </div>
                <div className="h-3 bg-white border border-[#D2CFC7] rounded-xs overflow-hidden">
                  <div className="h-full bg-[#2F4F35]" style={{ width: `${(3.71 / 5) * 100}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-[#161614]">Post-window [T₀+6, T₀+60]</span>
                  <span className="font-mono font-semibold text-[#8C342B]">-4.47% [-6.07, -2.57]</span>
                </div>
                <div className="h-3 bg-white border border-[#D2CFC7] rounded-xs overflow-hidden">
                  <div className="h-full bg-[#9A3E33]" style={{ width: `${(4.47 / 5) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="p-3 bg-white border border-[#D2CFC7] rounded-lg text-xs text-[#3F3E39] leading-relaxed">
              <strong className="text-[#161614]">VWAP-drift ablation:</strong> Removing the VWAP-drift component attenuates the High-severity run-up to{' '}
              <span className="font-mono">+1.73% [-3.60, +7.09]</span> and post-window reversal to{' '}
              <span className="font-mono">-2.44% [-6.00, +0.98]</span>—both legs lose significance. The reversal reflects pre-event price drift, not an independent volume signal.
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Positive Controls (6 SEBI Cases) & Power */}
      {view === 'controls' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl p-5 space-y-4">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#D2CFC7]">
              <h5 className="font-sans text-xs font-semibold text-[#161614]">
                Positive Control · 6 Documented SEBI Episodes (2016–2025)
              </h5>
              <span className="text-[11px] font-mono text-[#2F4F35]">3/6 top quintile (p = 0.099)</span>
            </div>

            <div className="space-y-3">
              {SEBI_CASES.map((c) => (
                <div key={c.name} className="space-y-1">
                  <div className="flex items-baseline justify-between text-xs gap-2">
                    <span className="font-semibold text-[#161614]">
                      {c.name}{' '}
                      <span className="font-normal text-[#52504A]">— {c.note}</span>
                    </span>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        c.topQuintile ? 'text-[#2F4F35]' : 'text-[#52504A]'
                      }`}
                    >
                      {c.score.toFixed(2)}
                    </span>
                  </div>
                  <div className="relative h-2.5 bg-white border border-[#D2CFC7] rounded-xs overflow-hidden">
                    {/* 0.80 top-quintile threshold line */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 w-[1.5px] bg-[#B38A42] z-10"
                      style={{ left: '80%' }}
                    />
                    <div
                      className={`h-full ${c.topQuintile ? 'bg-[#2F4F35]' : 'bg-[#8A877E]'}`}
                      style={{ width: `${c.score * 100}%` }}
                    />
                  </div>
                </div>
              ))}
              <p className="text-[11px] font-mono text-[#6E5C31] pt-1">
                Gold vertical rule marks the 0.80 top-quintile threshold (null rate 0.20).
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl space-y-3 text-xs text-[#3F3E39]">
              <h5 className="font-sans text-xs font-semibold text-[#161614] pb-2 border-b border-[#D2CFC7]">
                Minimum Detectable Effect (80% Power)
              </h5>
              <div className="flex justify-between">
                <span>Event Study CAR</span>
                <span className="font-mono font-semibold text-[#161614]">1.51% (est. +0.03%)</span>
              </div>
              <div className="flex justify-between">
                <span>Volume Placebo</span>
                <span className="font-mono font-semibold text-[#161614]">0.21 (est. +0.08)</span>
              </div>
              <div className="flex justify-between">
                <span>Track A Loss</span>
                <span className="font-mono font-semibold text-[#8C342B]">0.93% (est. -1.63%)</span>
              </div>
              <div className="flex justify-between">
                <span>Track B (Under-powered)</span>
                <span className="font-mono font-semibold text-[#52504A]">1.50% (est. +0.03%)</span>
              </div>
            </div>

            <div className="p-4 bg-white border border-[#D2CFC7] rounded-xl text-xs text-[#3F3E39] leading-relaxed">
              <strong className="text-[#161614]">Synthetic leakage curve:</strong> A 50% volume spike across a quarter of events is detected <span className="font-mono font-semibold text-[#2F4F35]">86%</span> of the time by the tail test (size 0.3%). The design reliably flags moderate widespread leakage, not sparse single-firm leaks.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
