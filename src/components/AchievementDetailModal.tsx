import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { AchievementItem } from '../data/portfolioData';
import { LaurelSprig } from './MonumentGraphics';
import { AchievementBrandLockup, AchievementLogo } from './AchievementLogos';

interface AchievementDetailModalProps {
  items: AchievementItem[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function AchievementDetailModal({
  items,
  activeId,
  onSelect,
  onClose,
}: AchievementDetailModalProps) {
  const activeIndex = items.findIndex((item) => item.id === activeId);
  const item = activeIndex >= 0 ? items[activeIndex] : null;

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const next = items[(activeIndex + 1) % items.length];
        onSelect(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev = items[(activeIndex - 1 + items.length) % items.length];
        onSelect(prev.id);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, items, activeIndex, onClose, onSelect]);

  if (!item) return null;

  const prevItem = items[(activeIndex - 1 + items.length) % items.length];
  const nextItem = items[(activeIndex + 1) % items.length];
  const isCodeforces = item.id === 'codeforces-pupil';
  const isCoHosted = item.id === 'icpc-huawei' || item.id === 'npc-janestreet';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#161614]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
      onClick={onClose}
    >
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F7F4EE] border border-[#ABA290] rounded-xs shadow-2xl ring-1 ring-inset ring-[#E5DFD2]"
      >

        {/* Modal Top Bar */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-[#D5CEBF] bg-[#EFEBE2]">
          <div className="flex items-center gap-3 text-xs text-[#4C5145]">
            <span className="font-semibold tracking-[0.12em] uppercase">
              {item.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close achievement details"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#161614] bg-[#F7F4EE] border border-[#BDB6A5] rounded-xs hover:border-[#2F4F35] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>

        {/* Hero Standing Banner */}
        <div className="px-6 sm:px-8 pt-8 pb-6 text-center space-y-3 border-b border-[#D5CEBF]">
          <div className="flex justify-center">
            {isCoHosted ? (
              <AchievementBrandLockup id={item.id} size="modal" />
            ) : (
              <AchievementLogo
                id={item.id}
                className={
                  item.id === 'advent-fpga'
                    ? 'h-8 sm:h-9 w-auto'
                    : item.id === 'imc-prosperity'
                      ? 'h-7 sm:h-8 w-auto'
                      : 'h-6 w-auto'
                }
              />
            )}
          </div>
          <p className="font-greek text-[13px] font-semibold tracking-[0.14em] uppercase text-[#43483C]">
            {isCoHosted ? (
              <span className="font-mono font-normal tracking-normal tabular-nums">{item.year}</span>
            ) : (
              <>
                {item.organizer} ·{' '}
                <span className="font-mono font-normal tracking-normal tabular-nums">{item.year}</span>
              </>
            )}
          </p>

          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <LaurelSprig side="left" className="w-7 h-16 sm:w-8 sm:h-18 shrink-0" />
            <span
              className={`font-achievement text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-none ${
                isCodeforces ? 'text-[#008000]' : 'text-[#17331C]'
              }`}
            >
              {item.highlight}
            </span>
            <LaurelSprig side="right" className="w-7 h-16 sm:w-8 sm:h-18 shrink-0" />
          </div>

          <h3
            id="achievement-modal-title"
            className="font-achievement text-2xl sm:text-[1.65rem] font-bold tracking-[-0.02em] text-[#161614] pt-1"
          >
            {item.event}
          </h3>

          {item.percentileFill !== undefined && (
            <div className="max-w-xs mx-auto pt-2 space-y-1">
              <div
                aria-hidden="true"
                className="h-1.5 w-full bg-[#DFD9CC] rounded-full overflow-hidden"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: item.percentileFill / 100 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full bg-[#2F4F35] origin-left"
                />
              </div>
              <p className="text-[11px] font-mono tabular-nums text-[#52564B]">
                Percentile Standing: {item.percentileFill}%+
              </p>
            </div>
          )}
        </div>

        {/* Structured Details Body */}
        <div className="px-6 sm:px-8 py-6 space-y-6">
          {/* Key Facts Strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-5 border-b border-[#D5CEBF]">
            <div>
              <dt className="text-xs text-[#52564B]">{item.rankLabel}</dt>
              <dd
                className={`text-sm sm:text-[15px] font-mono font-semibold tabular-nums mt-0.5 ${
                  isCodeforces ? 'text-[#008000]' : 'text-[#161614]'
                }`}
              >
                {item.rankValue}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#52564B]">{item.poolLabel}</dt>
              <dd className="text-sm sm:text-[15px] font-mono font-semibold tabular-nums text-[#161614] mt-0.5">
                {item.poolValue}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs text-[#52564B]">Year</dt>
              <dd className="text-sm sm:text-[15px] font-mono font-semibold tabular-nums text-[#161614] mt-0.5">
                {item.year}
              </dd>
            </div>
          </dl>

          {/* About */}
          <div className="space-y-2">
            <h4 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#2F4F35]">
              About
            </h4>
            <p className="text-[15px] leading-relaxed text-[#2F2F2B]">
              {item.detailOverview}
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-2.5">
            <h4 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#2F4F35]">
              Key Highlights
            </h4>
            <ul className="space-y-2">
              {item.detailHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14.5px] text-[#3F3E39] leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="font-greek text-[#2F4F35] font-semibold mt-0.5 shrink-0"
                  >
                    ·
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Previous / Next Gallery Navigation */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-t border-[#D5CEBF] bg-[#EFEBE2]">
          <button
            type="button"
            onClick={() => onSelect(prevItem.id)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#3F3E39] hover:text-[#161614] transition-colors cursor-pointer min-w-0"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="truncate">{prevItem.event}</span>
          </button>

          <span
            aria-hidden="true"
            className="hidden sm:inline text-[11px] font-mono text-[#686B61] shrink-0"
          >
            ← / → · Esc
          </span>

          <button
            type="button"
            onClick={() => onSelect(nextItem.id)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#161614] hover:text-[#2F4F35] transition-colors cursor-pointer min-w-0"
          >
            <span className="truncate">{nextItem.event}</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
