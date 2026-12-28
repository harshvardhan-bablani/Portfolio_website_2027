import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';
import { AchievementDetailModal } from './AchievementDetailModal';
import {
  IonicColumn,
  LaurelSprig,
  MonumentPlinth,
  SteleSilhouette,
  TorchBrazier,
} from './MonumentGraphics';
import { AchievementBrandLockup, AchievementLogo } from './AchievementLogos';

function SteleArchCard({
  item,
  variant = 'side',
  onOpen,
  standalone = false,
}: {
  item: AchievementItem;
  variant?: 'center' | 'side';
  onOpen: (id: string) => void;
  standalone?: boolean;
}) {
  const isCenter = variant === 'center';

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item.id)}
      aria-label={`View details for ${item.event} — ${item.highlight}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative block w-full text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#234329] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F2EA] ${
        isCenter ? 'aspect-[360/470]' : 'aspect-[360/414]'
      } ${standalone ? 'border-b border-[#A79B85]' : ''}`}
    >
      {/* Classical golden torch brazier seated cleanly onto center arch apex */}
      {isCenter && (
        <div
          className="absolute left-1/2 -translate-x-1/2 w-[26%] pointer-events-none z-20"
          style={{ top: '-16.7%' }}
        >
          <TorchBrazier className="w-full h-auto" />
        </div>
      )}

      {/* Seamless classical engraved marble silhouette */}
      <SteleSilhouette
        variant={variant}
        strokeClassName={
          isCenter
            ? 'stroke-[#938466] group-hover:stroke-[#1E3B23] group-focus-visible:stroke-[#1E3B23]'
            : 'stroke-[#A2957D] group-hover:stroke-[#1E3B23] group-focus-visible:stroke-[#1E3B23]'
        }
        innerStrokeClassName={
          isCenter
            ? 'stroke-[#C9B895] group-hover:stroke-[#7F9783]'
            : 'stroke-[#CFC5B1] group-hover:stroke-[#7F9783]'
        }
      />

      {/* Main chamber: pure classical typography + View details above engraved hairline */}
      <div
        className={`absolute inset-x-0 flex flex-col items-center justify-between ${
          isCenter
            ? 'top-[22%] bottom-[16.5%] px-[10%] pb-[4.5%]'
            : 'top-[23.5%] bottom-[18.8%] px-[10%] pb-[4.5%]'
        }`}
      >
        <div className="flex-1 flex flex-col items-center justify-center w-full">
          {/* Standing framed by olive laurels */}
          <div className="flex items-center justify-center gap-1.5 w-full">
            <LaurelSprig
              side="left"
              className={
                isCenter
                  ? 'w-5.5 sm:w-6.5 lg:w-5.5 xl:w-7 h-auto shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5'
                  : 'w-5 sm:w-5.5 lg:w-4.5 xl:w-5.5 h-auto shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5'
              }
            />
            <span
              className={`font-achievement font-bold tracking-[-0.03em] text-[#17331C] leading-none whitespace-nowrap ${
                isCenter
                  ? 'text-[2.05rem] sm:text-[2.45rem] lg:text-[2rem] xl:text-[2.5rem]'
                  : 'text-[1.72rem] sm:text-[2.05rem] lg:text-[1.64rem] xl:text-[1.95rem]'
              }`}
            >
              {item.highlight}
            </span>
            <LaurelSprig
              side="right"
              className={
                isCenter
                  ? 'w-5.5 sm:w-6.5 lg:w-5.5 xl:w-7 h-auto shrink-0 transition-transform duration-200 group-hover:translate-x-0.5'
                  : 'w-5 sm:w-5.5 lg:w-4.5 xl:w-5.5 h-auto shrink-0 transition-transform duration-200 group-hover:translate-x-0.5'
              }
            />
          </div>

          {/* Minimal hairline separator */}
          <span
            aria-hidden="true"
            className={`block my-2.5 h-[1.25px] w-12 transition-colors duration-200 ${
              isCenter
                ? 'bg-[#B99A55] group-hover:bg-[#1E3B23]'
                : 'bg-[#A8A394] group-hover:bg-[#1E3B23]'
            }`}
          />

          {/* Balanced contest title */}
          <h3
            className={`font-achievement font-bold tracking-[-0.02em] text-[#111512] leading-[1.2] text-balance ${
              isCenter
                ? 'text-[1.12rem] sm:text-[1.24rem] lg:text-[1.08rem] xl:text-[1.25rem] max-w-[19ch]'
                : 'text-[1rem] sm:text-[1.12rem] lg:text-[0.94rem] xl:text-[1.08rem] max-w-[20ch]'
            }`}
          >
            {item.event}
          </h3>

          {/* Plain-text organizer line */}
          {item.eventTag && (
            <p className="mt-2 font-achievement text-[10px] sm:text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#2F4633]">
              {item.eventTag}
            </p>
          )}
        </div>

        {/* Light classical View details button */}
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[12px] sm:text-[12.5px] font-medium tracking-[0.02em] text-[#1B2B1D] bg-[#F4F0E7] border border-[#9E937E] rounded-[3px] group-hover:bg-[#1A331E] group-hover:border-[#1A331E] group-hover:text-[#FBF9F4] transition-colors duration-200 whitespace-nowrap">
          <span>View details</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>

      {/* Integrated lower logo chamber directly inside each stone pillar */}
      <div
        className={`absolute inset-x-0 bottom-0 px-[10%] flex items-center justify-center ${
          isCenter ? 'h-[16.17%]' : 'h-[18.36%]'
        }`}
      >
        {item.id === 'icpc-huawei' || item.id === 'npc-janestreet' ? (
          <AchievementBrandLockup id={item.id} size="pillar" />
        ) : (
          <AchievementLogo id={item.id} className="h-7 sm:h-8.5 lg:h-7 xl:h-8 w-auto" />
        )}
      </div>
    </motion.button>
  );
}

function HallOfFameFrame({
  item,
  onOpen,
}: {
  item: AchievementItem;
  onOpen: (id: string) => void;
}) {
  const isCodeforces = item.id === 'codeforces-pupil';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#EFEAE0] border border-[#A89C85] p-[5px] rounded-[2px] hover:border-[#234329] transition-colors shadow-[0_6px_16px_-12px_rgba(24,22,16,0.3)]"
    >
      {/* Classical antique-brass pin accents at the 4 frame corners */}
      <span aria-hidden="true" className="absolute top-[2px] left-[2px] w-1 h-1 bg-[#B3934E]" />
      <span aria-hidden="true" className="absolute top-[2px] right-[2px] w-1 h-1 bg-[#B3934E]" />
      <span aria-hidden="true" className="absolute bottom-[2px] left-[2px] w-1 h-1 bg-[#B3934E]" />
      <span aria-hidden="true" className="absolute bottom-[2px] right-[2px] w-1 h-1 bg-[#B3934E]" />

      {/* Recessed inner gallery plaque */}
      <div className="h-full bg-[#FCFBF7] border border-[#D4CAB7] flex flex-col justify-between overflow-hidden">
        {/* Subtle classical brass top crown rule (Codeforces green accent for Pupil plaque) */}
        <div
          aria-hidden="true"
          className={
            isCodeforces
              ? 'h-[2px] w-full bg-gradient-to-r from-transparent via-[#008000] to-transparent opacity-80'
              : 'h-[2px] w-full bg-gradient-to-r from-transparent via-[#B89852] to-transparent opacity-80'
          }
        />

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
          {/* Header: Organizer logo lockup (with Huawei / IIT Bombay logos and no repeated names) */}
          {item.id === 'icpc-huawei' || item.id === 'npc-janestreet' ? (
            <div className="min-h-8 flex items-center">
              <AchievementBrandLockup id={item.id} size="card" />
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <div className="h-7 flex items-center shrink-0">
                <AchievementLogo
                  id={item.id}
                  className={
                    item.id === 'advent-fpga'
                      ? 'h-8 sm:h-8.5 w-auto'
                      : item.id === 'imc-prosperity'
                        ? 'h-7.5 sm:h-8 w-auto'
                        : 'h-5 w-auto'
                  }
                />
              </div>
              <span className="text-[10px] font-sans font-semibold tracking-[0.12em] uppercase text-[#5A5447] text-right leading-tight">
                {item.eventTag || item.organizer}
              </span>
            </div>
          )}

          {/* Centerpiece placement & title */}
          <div className="space-y-1">
            <p
              className={`font-achievement text-[1.25rem] sm:text-[1.35rem] font-bold tracking-[-0.02em] leading-tight ${
                isCodeforces ? 'text-[#008000]' : 'text-[#17331C]'
              }`}
            >
              {item.highlight}
            </p>
            <h4 className="font-achievement text-[15.5px] font-bold tracking-[-0.015em] text-[#161614] leading-snug">
              {item.event}
            </h4>
            <p className="text-[13px] text-[#45433D] leading-snug line-clamp-2">
              {item.summary}
            </p>
          </div>

          {/* Bottom hairline footer action */}
          <div className="pt-2.5 border-t border-[#E3DCCD] flex items-center justify-between gap-2">
            {isCodeforces ? (
              <a
                href="https://codeforces.com/profile/harshvardhanbablani"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 text-[11.5px] font-semibold text-[#006B00] bg-[#EEF6EE] border border-[#7EB27E] rounded-[3px] hover:bg-[#008000] hover:border-[#008000] hover:text-white transition-colors whitespace-nowrap"
              >
                Visit Profile
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#234329] hover:text-[#161614] underline underline-offset-4 decoration-[#234329]/45 hover:decoration-[#161614] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View details</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AchievementsSection() {
  const [activeAchievementId, setActiveAchievementId] = useState<string | null>(null);
  const [showFullArchive, setShowFullArchive] = useState(false);

  const icpc = ACHIEVEMENTS.find((a) => a.id === 'icpc-huawei')!;
  const imc = ACHIEVEMENTS.find((a) => a.id === 'imc-prosperity')!;
  const npc = ACHIEVEMENTS.find((a) => a.id === 'npc-janestreet')!;
  const benchmarks = ACHIEVEMENTS.filter((a) => a.tier === 'benchmark');
  const flagships = ACHIEVEMENTS.filter((a) => a.tier === 'flagship');

  const ledgerRows = showFullArchive ? [...benchmarks, ...flagships] : benchmarks;

  const handleToggleArchive = () => {
    setShowFullArchive((prev) => !prev);
  };

  return (
    <section
      id="achievements"
      className="relative overflow-hidden py-14 sm:py-20 bg-[#F6F2EA] border-y border-[#D4CCB9]"
    >
      {/* Subtle sunlit radial glow centered behind the triptych */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[10%] left-1/2 -translate-x-1/2 w-[980px] h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,253,247,0.85)_0%,rgba(247,241,229,0.28)_50%,transparent_74%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 space-y-10 sm:space-y-12">
        {/* Small Greek chapter corner heading */}
        <h2 className="font-display text-sm sm:text-[15px] font-semibold tracking-[0.12em] uppercase text-[#2A332B]">
          <span className="font-greek italic text-lg text-[#2F4F35] mr-1.5 lowercase tracking-normal font-semibold">
            α.
          </span>
          Achievements
        </h2>

        {/* Restored Centered Classical Display Title */}
        <div className="text-center space-y-2.5 -mt-4 sm:-mt-6">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <LaurelSprig side="left" className="w-6 h-11 sm:w-7 sm:h-13 shrink-0 -rotate-12" />
            <p className="font-greek text-3xl sm:text-5xl font-semibold tracking-[0.18em] uppercase text-[#162C1A] leading-none">
              Achievements
            </p>
            <LaurelSprig side="right" className="w-6 h-11 sm:w-7 sm:h-13 shrink-0 rotate-12" />
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-4 pt-0.5">
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-[#9E9583]"
            />
            <p className="font-sans text-[10.5px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#2D332B]">
              A Record of Competitions, Problem Solving and Technical Milestones
            </p>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-[#9E9583]"
            />
          </div>
        </div>

        {/* Upper Monument: Light Classical 3-Arch Triptych */}
        <div className="pt-8 sm:pt-12 lg:pt-14 max-w-5xl mx-auto">
          {/* Desktop connected Ionic-column triptych synced to exact springY=152 */}
          <div className="hidden lg:flex items-end justify-center px-8 xl:px-9 gap-6">
            {/* Left Stele + outer left Ionic column locked to 152/414 = 36.71% */}
            <div className="relative flex-[0.94]">
              <div
                className="absolute -left-[24px] bottom-0 z-20 flex"
                style={{ top: '36.71%' }}
              >
                <IonicColumn className="h-full" />
              </div>
              <SteleArchCard
                item={imc}
                variant="side"
                onOpen={setActiveAchievementId}
              />
            </div>

            {/* Center Stele + both tall inner Ionic columns locked to 152/470 = 32.34% */}
            <div className="relative flex-[1.12] z-10">
              <div
                className="absolute -left-[34px] bottom-0 z-30 flex"
                style={{ top: '32.34%' }}
              >
                <IonicColumn tall className="h-full" />
              </div>

              <SteleArchCard
                item={icpc}
                variant="center"
                onOpen={setActiveAchievementId}
              />

              <div
                className="absolute -right-[34px] bottom-0 z-30 flex"
                style={{ top: '32.34%' }}
              >
                <IonicColumn tall className="h-full" />
              </div>
            </div>

            {/* Right Stele + outer right Ionic column locked to 152/414 = 36.71% */}
            <div className="relative flex-[0.94]">
              <SteleArchCard
                item={npc}
                variant="side"
                onOpen={setActiveAchievementId}
              />
              <div
                className="absolute -right-[24px] bottom-0 z-20 flex"
                style={{ top: '36.71%' }}
              >
                <IonicColumn className="h-full" />
              </div>
            </div>
          </div>

          {/* Mobile & tablet responsive arched stelae */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:hidden items-end">
            <div className="md:order-2 pt-10 md:pt-0">
              <SteleArchCard
                item={icpc}
                variant="center"
                onOpen={setActiveAchievementId}
                standalone
              />
            </div>
            <div className="md:order-1">
              <SteleArchCard
                item={imc}
                variant="side"
                onOpen={setActiveAchievementId}
                standalone
              />
            </div>
            <div className="md:order-3">
              <SteleArchCard
                item={npc}
                variant="side"
                onOpen={setActiveAchievementId}
                standalone
              />
            </div>
          </div>

          {/* Unified classical meander plinth base with centered Omega medallion */}
          <div className="hidden lg:block">
            <MonumentPlinth />
          </div>
        </div>

        {/* Lower Tier: Compact Greek Hall of Fame Framed Gallery */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <LaurelSprig side="left" className="w-6 h-11 shrink-0 -rotate-12" />
            <h3 className="font-greek text-3xl sm:text-[2.15rem] font-semibold tracking-[-0.01em] text-[#162C1A] whitespace-nowrap">
              All Achievements
            </h3>
            <span
              aria-hidden="true"
              className="flex-1 h-px ml-2 bg-gradient-to-r from-[#8A8270] via-[#B4AC99]/70 to-transparent"
            />
          </div>

          {/* Hall of Fame Framed Plaques: 2 compact frames by default, full archive in same gallery frame style */}
          <div
            className={
              showFullArchive
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5'
                : 'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-4xl mx-auto'
            }
          >
            <AnimatePresence mode="popLayout">
              {ledgerRows.map((item) => (
                <HallOfFameFrame
                  key={item.id}
                  item={item}
                  onOpen={setActiveAchievementId}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Centered Footer Laurel + View Full Archive Toggle */}
          <div className="pt-1 flex flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-1 opacity-90">
              <LaurelSprig side="left" className="w-4.5 h-8 -rotate-[32deg]" />
              <LaurelSprig side="right" className="w-4.5 h-8 rotate-[32deg]" />
            </div>

            <div className="flex items-center justify-center gap-4 w-full max-w-2xl">
              <span
                aria-hidden="true"
                className="flex-1 h-px bg-gradient-to-r from-transparent to-[#ABA391]"
              />
              <button
                type="button"
                onClick={handleToggleArchive}
                className="inline-flex items-center gap-2 font-sans text-[11.5px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#222B23] hover:text-[#1D3B23] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {showFullArchive ? 'Show Compact View' : 'View Full Archive'}
                </span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200"
                  aria-hidden="true"
                />
              </button>
              <span
                aria-hidden="true"
                className="flex-1 h-px bg-gradient-to-l from-transparent to-[#ABA391]"
              />
            </div>
          </div>
        </div>
      </div>

      <AchievementDetailModal
        items={ACHIEVEMENTS}
        activeId={activeAchievementId}
        onSelect={setActiveAchievementId}
        onClose={() => setActiveAchievementId(null)}
      />
    </section>
  );
}
