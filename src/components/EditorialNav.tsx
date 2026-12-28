import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { OliveLaurelMark } from './GreekAccents';

interface EditorialNavProps {
  onOpenIndex: () => void;
}

const CHAPTERS = [
  { id: 'achievements', symbol: 'α', label: 'Achievements' },
  { id: 'projects', symbol: 'β', label: 'Projects' },
  { id: 'experience', symbol: 'γ', label: 'Experience' },
  { id: 'research', symbol: 'δ', label: 'Research' },
  { id: 'skills', symbol: 'ε', label: 'Skills' },
];

export function EditorialNav({ onOpenIndex }: EditorialNavProps) {
  const [activeId, setActiveId] = useState<string>('achievements');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);

      const triggerY = scrollTop + window.innerHeight * 0.35;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= triggerY) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeChapter =
    CHAPTERS.find((ch) => ch.id === activeId) ?? CHAPTERS[0];

  const jumpTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-5xl mx-auto pointer-events-auto relative overflow-hidden bg-[#FAF9F7]/95 backdrop-blur-md border border-[#C9C5BC] rounded-lg shadow-xs">
        <div className="px-3 sm:px-4 h-13 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand wordmark with minimal olive laurel crown */}
          <button
            type="button"
            onClick={() => jumpTo('top')}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-2 font-display text-base sm:text-[17px] font-bold tracking-tight text-[#161614] hover:text-[#2F4F35] transition-colors whitespace-nowrap shrink-0"
          >
            <OliveLaurelMark className="w-5 h-5 text-[#2F4F35]" />
            <span className="lg:hidden">HB</span>
            <span className="hidden lg:inline">Harshvardhan Bablani</span>
          </button>

          {/* Zone 2: Greek-indexed chapter switcher */}
          <nav
            aria-label="Portfolio chapters"
            className="hidden md:flex items-center gap-0.5 p-1 bg-[#EAE8E2] border border-[#D2CFC7] rounded-md"
          >
            {CHAPTERS.map((ch) => {
              const isActive = activeId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpTo(ch.id)}
                  className={`relative px-2.5 lg:px-3 py-1.5 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#3F3E39] hover:text-[#161614]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="top-active-chapter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-[#161614] rounded-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span
                      className={`hidden lg:inline font-greek italic text-[15px] leading-none ${
                        isActive ? 'text-[#B9CEBC]' : 'text-[#2F4F35]'
                      }`}
                    >
                      {ch.symbol}
                    </span>
                    <span>{ch.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Mobile active chapter selector */}
          <button
            type="button"
            onClick={onOpenIndex}
            className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium text-[#161614] bg-[#EAE8E2] border border-[#D2CFC7] rounded-md whitespace-nowrap shrink-0"
          >
            <span className="font-greek italic text-[15px] leading-none text-[#2F4F35]">
              {activeChapter.symbol}
            </span>
            <span>{activeChapter.label}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#3F3E39]" />
          </button>

          {/* Zone 3: Olive laurel primary CTA */}
          <div className="flex items-center shrink-0">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#2F4F35] rounded-md hover:bg-[#161614] transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Resume PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>
          </div>
        </div>

        {/* Continuous olive green scroll progress hairline */}
        <div aria-hidden="true" className="h-[2px] w-full bg-[#DFDDD6]">
          <div
            className="h-full bg-[#2F4F35] transition-transform duration-150 ease-out origin-left"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </div>
    </header>
  );
}
