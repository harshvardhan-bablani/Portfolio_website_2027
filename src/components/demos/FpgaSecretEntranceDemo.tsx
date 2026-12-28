import { useEffect, useMemo, useState } from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';

interface DialInstruction {
  raw: string;
  dir: 'L' | 'R';
  steps: number;
}

interface CycleSample {
  cycle: number;
  dialPos: number;
  remainingSteps: number;
  dir: 'L' | 'R';
  moving: boolean;
  zeroHit: boolean;
  instrIndex: number;
}

const PRESETS: { label: string; sequence: string }[] = [
  {
    label: 'Official AoC Example',
    sequence: 'L68, L30, R48, L5, R60, L55, L1, L99, R14, L82',
  },
  {
    label: 'Boundary Wrap Stress',
    sequence: 'L50, L1, R1, R99, L100, R200, L50',
  },
  {
    label: 'High-Frequency Zero',
    sequence: 'L50, R1, L1, R1, L1, R100, L100',
  },
];

function parseInstructions(input: string): DialInstruction[] {
  return input
    .split(/[\s,;\n]+/)
    .map((t) => t.trim().toUpperCase())
    .filter((t) => /^[LR]\d+$/.test(t))
    .map((t) => ({
      raw: t,
      dir: t[0] as 'L' | 'R',
      steps: Math.min(400, Math.max(1, parseInt(t.slice(1), 10))),
    }));
}

export function FpgaSecretEntranceDemo() {
  const [sequenceInput, setSequenceInput] = useState(PRESETS[0].sequence);
  const [currentCycleIdx, setCurrentCycleIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const instructions = useMemo(() => parseInstructions(sequenceInput), [sequenceInput]);

  const simulation = useMemo(() => {
    const cycles: CycleSample[] = [];
    let pos = 50;
    let part1EndZero = 0;
    let part2ClickZero = 0;
    let cycleNum = 0;

    // Reset state: pos = 50, remaining_steps = 0, zero_count = 0
    cycles.push({
      cycle: 0,
      dialPos: 50,
      remainingSteps: 0,
      dir: 'R',
      moving: false,
      zeroHit: false,
      instrIndex: -1,
    });

    instructions.forEach((instr, instrIdx) => {
      for (let s = 0; s < instr.steps; s++) {
        cycleNum++;
        // On each active clock tick while remaining_steps > 0, update pos and decrement counter
        const remainingAfter = instr.steps - (s + 1);
        if (instr.dir === 'R') {
          pos = pos === 99 ? 0 : pos + 1;
        } else {
          pos = pos === 0 ? 99 : pos - 1;
        }
        const zeroHit = pos === 0;
        if (zeroHit) part2ClickZero++;
        cycles.push({
          cycle: cycleNum,
          dialPos: pos,
          remainingSteps: remainingAfter,
          dir: instr.dir,
          moving: true,
          zeroHit,
          instrIndex: instrIdx,
        });
      }
      if (pos === 0) {
        part1EndZero++;
      }
    });

    return { cycles, part1EndZero, part2ClickZero };
  }, [instructions]);

  const maxCycle = simulation.cycles.length - 1;
  const clampedIdx = Math.min(currentCycleIdx, maxCycle);
  const currentSample = simulation.cycles[clampedIdx] ?? simulation.cycles[0];

  const liveCounters = useMemo(() => {
    let clicksAtZero = 0;
    let endZeros = 0;
    for (let i = 1; i <= clampedIdx; i++) {
      const c = simulation.cycles[i];
      if (c.zeroHit) clicksAtZero++;
      const next = simulation.cycles[i + 1];
      const isInstructionEnd = !next || next.instrIndex !== c.instrIndex;
      if (isInstructionEnd && c.dialPos === 0) {
        endZeros++;
      }
    }
    return { clicksAtZero, endZeros };
  }, [simulation.cycles, clampedIdx]);

  useEffect(() => {
    if (!isRunning) return;
    if (clampedIdx >= maxCycle) {
      setIsRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setCurrentCycleIdx((prev) => {
        if (prev >= maxCycle) {
          setIsRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 35);
    return () => window.clearInterval(timer);
  }, [isRunning, clampedIdx, maxCycle]);

  const handleStepInstruction = () => {
    setIsRunning(false);
    if (clampedIdx >= maxCycle) return;
    const currInstr = simulation.cycles[clampedIdx].instrIndex;
    let target = clampedIdx + 1;
    while (
      target < maxCycle &&
      simulation.cycles[target].instrIndex === simulation.cycles[clampedIdx + 1].instrIndex
    ) {
      target++;
    }
    if (currInstr === -1) {
      target = 1;
      while (target < maxCycle && simulation.cycles[target + 1]?.instrIndex === 0) {
        target++;
      }
    }
    setCurrentCycleIdx(target);
  };

  const handlePreset = (seq: string) => {
    setIsRunning(false);
    setSequenceInput(seq);
    setCurrentCycleIdx(0);
  };

  const waveWindow = useMemo(() => {
    const windowSize = 18;
    const start = Math.max(0, clampedIdx - windowSize + 1);
    return simulation.cycles.slice(start, clampedIdx + 1);
  }, [simulation.cycles, clampedIdx]);

  const dialAngleDeg = (currentSample.dialPos / 100) * 360;
  const activeInstr =
    currentSample.instrIndex >= 0 ? instructions[currentSample.instrIndex] : null;

  return (
    <div className="space-y-4">
      {/* Compact repo context bar matching README */}
      <div className="px-4 py-2.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs text-[#3F3E39]">
        <span>
          <strong className="font-semibold text-[#161614]">
            AoC 2025 – Day 1: Secret Entrance
          </strong>{' '}
          · Sequential Hardcaml RTL (<code className="font-mono text-[11px]">Safe_dial</code>)
          with 1 clock cycle per dial click
        </span>
        <span className="font-mono tabular-nums text-[11px] text-[#2F4F35] font-semibold">
          {sequenceInput === PRESETS[0].sequence
            ? 'Testbench Expected — P1: 3 · P2: 6'
            : `${instructions.length} instr · ${maxCycle} cycles`}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-xs text-[#3F3E39] mb-3">
              <span>Clocked Safe Dial (0–99)</span>
              <span className="font-mono tabular-nums">
                Cycle {currentSample.cycle} / {maxCycle}
              </span>
            </div>

            <div className="relative w-52 h-52 my-2">
              <svg viewBox="0 0 220 220" className="w-full h-full">
                <circle cx="110" cy="110" r="98" fill="#FFFFFF" stroke="#C9C5BC" strokeWidth="1.5" />
                {Array.from({ length: 100 }).map((_, n) => {
                  const angle = (n / 100) * 2 * Math.PI - Math.PI / 2;
                  const isMajor = n % 10 === 0;
                  const rOuter = 94;
                  const rInner = isMajor ? 82 : 89;
                  const x1 = 110 + rInner * Math.cos(angle);
                  const y1 = 110 + rInner * Math.sin(angle);
                  const x2 = 110 + rOuter * Math.cos(angle);
                  const y2 = 110 + rOuter * Math.sin(angle);
                  return (
                    <line
                      key={n}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={n === 0 ? '#2F4F35' : isMajor ? '#3F3E39' : '#D5D3CC'}
                      strokeWidth={n === 0 ? 2.5 : isMajor ? 1.5 : 1}
                    />
                  );
                })}

                {[0, 25, 50, 75].map((n) => {
                  const angle = (n / 100) * 2 * Math.PI - Math.PI / 2;
                  const x = 110 + 70 * Math.cos(angle);
                  const y = 110 + 70 * Math.sin(angle);
                  return (
                    <text
                      key={n}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className={`text-[11px] font-mono font-semibold ${
                        n === 0 ? 'fill-[#2F4F35]' : 'fill-[#3F3E39]'
                      }`}
                    >
                      {n}
                    </text>
                  );
                })}

                <g transform={`rotate(${dialAngleDeg} 110 110)`}>
                  <line
                    x1="110"
                    y1="110"
                    x2="110"
                    y2="24"
                    stroke={currentSample.zeroHit ? '#2F4F35' : '#161614'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="110"
                    cy="24"
                    r="4"
                    fill={currentSample.zeroHit ? '#2F4F35' : '#161614'}
                  />
                </g>

                <circle cx="110" cy="110" r="30" fill="#161614" />
                <text
                  x="110"
                  y="107"
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="text-xl font-mono font-semibold fill-white"
                >
                  {String(currentSample.dialPos).padStart(2, '0')}
                </text>
                <text
                  x="110"
                  y="125"
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="text-[9px] font-mono fill-[#9A9A94]"
                >
                  {currentSample.moving ? `DIR ${currentSample.dir}` : 'IDLE'}
                </text>
              </svg>
            </div>

            <div className="w-full text-center mt-1 min-h-[20px]">
              {currentSample.zeroHit ? (
                <span className="text-xs font-semibold text-[#2F4F35]">
                  zero_hit = 1 (moving &amp; next pos == 0) · zero_count++
                </span>
              ) : activeInstr ? (
                <span className="text-xs text-[#3F3E39]">
                  Instr {currentSample.instrIndex + 1}:{' '}
                  <span className="font-mono font-semibold text-[#161614]">{activeInstr.raw}</span>{' '}
                  · remaining_steps ={' '}
                  <span className="font-mono tabular-nums">{currentSample.remainingSteps}</span>
                </span>
              ) : (
                <span className="text-xs text-[#3F3E39]">
                  Reset State (pos = 50, remaining_steps = 0, zero_count = 0)
                </span>
              )}
            </div>
          </div>

          <div className="p-4 bg-white border border-[#D2CFC7] rounded-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="fpga-seq" className="text-xs font-semibold text-[#161614]">
                Instruction Stream (instr_dist, dir)
              </label>
              <div className="flex flex-wrap gap-1">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => handlePreset(p.sequence)}
                    className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sequenceInput === p.sequence
                        ? 'bg-[#161614] text-white'
                        : 'bg-[#F2F1EE] text-[#3F3E39] hover:text-[#161614]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              id="fpga-seq"
              rows={2}
              value={sequenceInput}
              onChange={(e) => {
                setIsRunning(false);
                setSequenceInput(e.target.value);
                setCurrentCycleIdx(0);
              }}
              className="w-full px-3 py-2 text-xs font-mono bg-[#F2F1EE] border border-[#D2CFC7] rounded-lg focus:outline-2 focus:outline-[#2F4F35]"
              placeholder="e.g. L68, L30, R48, L5..."
            />

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (clampedIdx >= maxCycle) setCurrentCycleIdx(0);
                  setIsRunning((r) => !r);
                }}
                disabled={maxCycle === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#2F4F35] rounded-lg hover:bg-[#233C28] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isRunning ? 'Pause Clock' : 'Run Clock'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setCurrentCycleIdx((c) => Math.min(maxCycle, c + 1));
                }}
                disabled={clampedIdx >= maxCycle}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#161614] bg-white border border-[#C9C5BC] rounded-lg hover:bg-[#F2F1EE] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                +1 Click
              </button>
              <button
                type="button"
                onClick={handleStepInstruction}
                disabled={clampedIdx >= maxCycle}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#161614] bg-white border border-[#C9C5BC] rounded-lg hover:bg-[#F2F1EE] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
                Next Instr
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setCurrentCycleIdx(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#161614] bg-white border border-[#C9C5BC] rounded-lg hover:bg-[#F2F1EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Exact 3 README registers + Part 1 end-of-instruction comparison */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
              <p className="text-xs font-mono text-[#3F3E39]">pos[6:0]</p>
              <p className="text-xl font-mono font-semibold tabular-nums text-[#161614] mt-1">
                {currentSample.dialPos}
              </p>
              <p className="text-[11px] font-mono text-[#52504A] tabular-nums">
                0b{currentSample.dialPos.toString(2).padStart(7, '0')}
              </p>
            </div>

            <div className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
              <p className="text-xs font-mono text-[#3F3E39]">remaining_steps</p>
              <p className="text-xl font-mono font-semibold tabular-nums text-[#161614] mt-1">
                {currentSample.remainingSteps}
              </p>
              <p className="text-[11px] font-mono text-[#52504A] tabular-nums">
                {currentSample.remainingSteps > 0 ? '16b · moving' : '16b · idle'}
              </p>
            </div>

            <div className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
              <p className="text-xs text-[#3F3E39]">Part 1 (End Zeros)</p>
              <p className="text-xl font-mono font-semibold tabular-nums text-[#161614] mt-1">
                {liveCounters.endZeros}
              </p>
              <p className="text-[11px] font-mono text-[#52504A] tabular-nums">
                Final: {simulation.part1EndZero}
              </p>
            </div>

            <div className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
              <p className="text-xs font-mono text-[#2F4F35] font-medium">zero_count[31:0]</p>
              <p className="text-xl font-mono font-semibold tabular-nums text-[#2F4F35] mt-1">
                {liveCounters.clicksAtZero}
              </p>
              <p className="text-[11px] font-mono text-[#52504A] tabular-nums">
                Part 2 Final: {simulation.part2ClickZero}
              </p>
            </div>
          </div>

          <div className="p-4 bg-[#161614] text-[#E6E5E0] rounded-xl">
            <div className="flex items-center justify-between text-xs text-[#9A9A94] mb-4">
              <span>Hardcaml Cyclesim Waveform Trace</span>
              <span className="font-mono tabular-nums">Window: {waveWindow.length} cycles</span>
            </div>

            <div className="space-y-3.5 overflow-x-auto">
              <div className="grid grid-cols-12 items-center gap-2 min-w-[440px]">
                <span className="col-span-3 font-mono text-[11px] text-[#9A9A94]">clk</span>
                <div className="col-span-9 flex items-center h-5">
                  {waveWindow.map((w) => (
                    <div
                      key={w.cycle}
                      className="flex-1 h-full border-t-2 border-r-2 border-slate-500/80 relative"
                    >
                      <span className="absolute -bottom-3.5 left-0 text-[9px] font-mono text-slate-500 tabular-nums">
                        {w.cycle % 2 === 0 ? w.cycle : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-12 items-center gap-2 min-w-[440px] pt-1">
                <span className="col-span-3 font-mono text-[11px] text-[#9A9A94]">
                  dir (R=1, L=0)
                </span>
                <div className="col-span-9 flex items-end h-5">
                  {waveWindow.map((w) => {
                    const high = w.moving && w.dir === 'R';
                    return (
                      <div
                        key={w.cycle}
                        className={`flex-1 transition-colors ${
                          high
                            ? 'h-4.5 border-t-2 border-emerald-400 bg-emerald-400/10'
                            : 'h-1 border-t-2 border-slate-500'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-12 items-center gap-2 min-w-[440px]">
                <span className="col-span-3 font-mono text-[11px] text-[#A8C0AC]">zero_hit</span>
                <div className="col-span-9 flex items-end h-5">
                  {waveWindow.map((w) => (
                    <div
                      key={w.cycle}
                      className={`flex-1 ${
                        w.zeroHit
                          ? 'h-4.5 border-t-2 border-[#A8C0AC] bg-[#A8C0AC]/25'
                          : 'h-1 border-t-2 border-slate-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-12 items-center gap-2 min-w-[440px]">
                <span className="col-span-3 font-mono text-[11px] text-[#E6E5E0]">pos[6:0]</span>
                <div className="col-span-9 flex items-center gap-0.5 h-6.5">
                  {waveWindow.map((w) => (
                    <div
                      key={w.cycle}
                      className={`flex-1 h-full flex items-center justify-center text-[10px] font-mono tabular-nums rounded-xs border ${
                        w.zeroHit
                          ? 'border-[#A8C0AC] bg-[#2F4F35]/45 text-white font-semibold'
                          : 'border-slate-700 bg-slate-800/70 text-slate-300'
                      }`}
                    >
                      {w.dialPos}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-12 items-center gap-2 min-w-[440px]">
                <span className="col-span-3 font-mono text-[11px] text-amber-200/85">
                  remaining_steps
                </span>
                <div className="col-span-9 flex items-center gap-0.5 h-6">
                  {waveWindow.map((w) => (
                    <div
                      key={w.cycle}
                      className={`flex-1 h-full flex items-center justify-center text-[9.5px] font-mono tabular-nums rounded-xs border ${
                        w.remainingSteps === 0
                          ? 'border-amber-400/45 bg-amber-500/10 text-amber-200'
                          : 'border-slate-700/80 bg-slate-900/80 text-slate-400'
                      }`}
                    >
                      {w.remainingSteps}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-sans text-xs font-semibold text-[#161614]">
                Rotation Instruction Pipeline
              </h4>
              <span className="text-xs text-[#3F3E39]">Click an instruction to jump</span>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-[104px] overflow-y-auto">
              {instructions.map((instr, idx) => {
                const isActive = currentSample.instrIndex === idx;
                const isDone = currentSample.instrIndex > idx;
                return (
                  <button
                    key={`${instr.raw}-${idx}`}
                    type="button"
                    onClick={() => {
                      setIsRunning(false);
                      const lastCycleOfInstr = simulation.cycles.reduce(
                        (acc, c, ci) => (c.instrIndex === idx ? ci : acc),
                        0
                      );
                      setCurrentCycleIdx(lastCycleOfInstr);
                    }}
                    className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#2F4F35] text-white border-[#2F4F35]'
                        : isDone
                          ? 'bg-white text-[#52504A] border-[#D2CFC7]'
                          : 'bg-white text-[#161614] border-[#C9C5BC] hover:border-[#161614]'
                    }`}
                  >
                    {instr.raw}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
