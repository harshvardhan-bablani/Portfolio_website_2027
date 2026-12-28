import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GreekSunMark } from './GreekAccents';

const ENGINEERING_PILLARS = [
  {
    symbol: 'Δ',
    title: 'Building from first principles',
    detail: 'Clear architecture, tight abstractions, dependable systems.',
  },
  {
    symbol: 'Σ',
    title: 'Full-stack engineering',
    detail: 'End-to-end web products built for scale.',
  },
  {
    symbol: 'Ω',
    title: 'AI-based systems',
    detail: 'Local RAG, typed schemas, and fine-tuning.',
  },
];

function GitHubGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current shrink-0">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.16v3.2c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current shrink-0">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative overflow-hidden pt-14 sm:pt-20 pb-14 sm:pb-16 bg-[#F2F1EE]">
      {/* Minimal rotating yellow Greek sun on the right */}
      <div
        aria-hidden="true"
        className="hidden md:flex items-start justify-end absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6 sm:px-8 pt-10 sm:pt-14 pointer-events-none select-none z-10"
      >
        <GreekSunMark className="w-[270px] h-[270px] lg:w-[330px] lg:h-[330px] text-[#CA8A04]/80 lg:translate-x-4" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 sm:px-8 space-y-12">
        <div className="max-w-xl lg:max-w-[38rem] space-y-6">
          <p className="text-sm sm:text-[15px] font-semibold tracking-[0.01em] text-[#2A332B]">
            Software Engineer · {PROFILE.location}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-[-0.025em] text-[#161614]">
            Hi, I&apos;m Harshvardhan{' '}
            <span className="inline-flex items-baseline whitespace-nowrap">
              <span>Bablani</span>
              <span
                aria-hidden="true"
                className="inline-block ml-4 sm:ml-5 h-[2.5px] w-24 sm:w-44 lg:w-56 -translate-y-[0.18em] rounded-full bg-gradient-to-r from-[#2F4F35] via-[#2F4F35]/60 to-transparent"
              />
            </span>
          </h1>

          <div className="space-y-2.5 max-w-xl">
            <p className="text-2xl sm:text-[26px] font-bold leading-snug tracking-[-0.02em] text-[#234329]">
              I turn complex problems into reliable systems.
            </p>
            <p className="text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#3F3E39]">
              Working across full-stack products, AI systems, quantitative research, and open-source projects.
            </p>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#161614] rounded-md hover:bg-[#2B2B28] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
            >
              <GitHubGlyph />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2F4F35] rounded-md hover:bg-[#233C28] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
            >
              <LinkedInGlyph />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
            </a>

            <div className="inline-flex items-center bg-[#FAF9F7] border border-[#C9C5BC] rounded-md overflow-hidden shrink-0">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#161614] hover:bg-[#EAE8E2] transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-[#57554E]" />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="px-2.5 py-2.5 border-l border-[#C9C5BC] text-[#57554E] hover:text-[#161614] hover:bg-[#EAE8E2] transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#2F4F35]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#D2CFC7]">
          {ENGINEERING_PILLARS.map((item) => (
            <div key={item.symbol} className="space-y-1.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-greek text-lg font-semibold text-[#2F4F35]">
                  {item.symbol}
                </span>
                <h2 className="font-sans text-[15px] font-semibold text-[#161614]">
                  {item.title}
                </h2>
              </div>
              <p className="text-[15px] text-[#3F3E39] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
