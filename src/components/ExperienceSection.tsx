import { Fragment } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE, type ExperienceItem } from '../data/portfolioData';

const HIGHLIGHT_TERMS = [
  'Firebase (Auth, Firestore, Hosting)',
  '30+ students and IT professionals',
  '20 merged pull requests in Rust',
  'single-pass computation',
  'role-scoped security rules',
  '150+ active signed-in users',
  'self-serve contest registration',
  'real-time leaderboard sync',
  'authenticated session flows',
  'Adobe Express design systems',
  'SPI numeric query support',
  'Welford accumulation',
  '1-month product program',
  'live training workshop',
  'options pricing',
  'risk analytics',
  'problem setting',
  'progress dashboards',
  'generative workflows',
  'Codeforces contests',
  '1,000+ user scale',
  '650+ members',
  'pgQuant',
];

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const HIGHLIGHT_REGEX = new RegExp(
  `(${HIGHLIGHT_TERMS.map(escapeRegex).join('|')})`,
  'g',
);

function renderHighlightedBullet(text: string) {
  const parts = text.split(HIGHLIGHT_REGEX);
  return parts.map((part, idx) => {
    const isMatch = HIGHLIGHT_TERMS.includes(part);
    if (!isMatch) {
      return <Fragment key={idx}>{part}</Fragment>;
    }
    return (
      <strong
        key={idx}
        className="font-semibold text-[#16301B] underline decoration-[#BEA05E]/80 underline-offset-[3px] decoration-[1.5px]"
      >
        {part}
      </strong>
    );
  });
}

function KwocLogo({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="8" fill="#13294B" />
      <path
        d="M24 7V41M9.5 15.5L38.5 32.5M38.5 15.5L9.5 32.5"
        stroke="#60A5FA"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle cx="24" cy="24" r="11" fill="#13294B" stroke="#FBBF24" strokeWidth="2.2" />
      <path
        d="M20.5 19.5L16.5 24L20.5 28.5M27.5 19.5L31.5 24L27.5 28.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="25" y1="18.5" x2="23" y2="29.5" stroke="#FBBF24" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

function AdobeLogo({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="6" fill="#EB1000" />
      <polygon points="29.4,9 41,9 41,39" fill="#FFFFFF" />
      <polygon points="18.6,9 7,9 7,39" fill="#FFFFFF" />
      <polygon points="24,20.2 31.6,39 26.6,39 24.4,33 19.2,33" fill="#FFFFFF" />
    </svg>
  );
}

function ExperienceLogo({ item }: { item: ExperienceItem }) {
  if (item.logoPath) {
    return (
      <div className="w-12 h-12 shrink-0 rounded-[6px] bg-white border border-[#DCD6C9] p-1 flex items-center justify-center overflow-hidden">
        <img
          src={item.logoPath}
          alt={`${item.organization} logo`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (item.id === 'kwoc') {
    return (
      <div className="w-12 h-12 shrink-0 rounded-[6px] bg-[#13294B] flex items-center justify-center overflow-hidden">
        <KwocLogo className="w-11 h-11" />
      </div>
    );
  }

  if (item.id === 'adobe') {
    return (
      <div className="w-12 h-12 shrink-0 rounded-[6px] bg-[#EB1000] flex items-center justify-center overflow-hidden">
        <AdobeLogo className="w-11 h-11" />
      </div>
    );
  }

  return null;
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 bg-[#FAF9F7] border-y border-[#D2CFC7]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161614]">
            <span className="font-greek italic text-[#2F4F35] mr-2 font-semibold">
              γ.
            </span>
            Experience
          </h2>
          <p className="text-[13px] sm:text-sm text-[#52504A]">
            Leadership, open source &amp; product roles
          </p>
        </div>

        <div className="relative">
          {/* Continuous vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-[7px] md:left-[12.5rem] w-px bg-gradient-to-b from-[#2F4F35]/60 via-[#C4BDB0] to-[#C4BDB0]/25"
          />

          <ol>
            {EXPERIENCE.map((exp, idx) => {
              const isCurrent = exp.period.toLowerCase().includes('present');
              const isLast = idx === EXPERIENCE.length - 1;

              return (
                <motion.li
                  key={exp.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.32,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative pl-8 md:pl-0 md:grid md:grid-cols-[12.5rem_1fr] items-start"
                >
                  {/* Timeline node marker centered directly on the spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 md:left-[calc(12.5rem-7px)] top-[18px] w-[15px] h-[15px] rounded-full flex items-center justify-center transition-colors duration-200 ${
                      isCurrent
                        ? 'bg-[#FAF9F7] border-[1.75px] border-[#2F4F35]'
                        : 'bg-[#FAF9F7] border-[1.75px] border-[#9B9486] group-hover:border-[#2F4F35]'
                    }`}
                  >
                    <span
                      className={`w-[5px] h-[5px] rounded-full transition-colors duration-200 ${
                        isCurrent
                          ? 'bg-[#2F4F35]'
                          : 'bg-[#9B9486] group-hover:bg-[#2F4F35]'
                      }`}
                    />
                  </span>

                  {/* Left date column (desktop) */}
                  <div className="hidden md:block md:pr-8 md:pt-[14px] text-right">
                    <p className="text-[13px] font-mono font-semibold text-[#1E3321] whitespace-nowrap">
                      {exp.period}
                    </p>
                    <p className="text-[12.5px] text-[#615E57] mt-0.5">
                      {exp.location}
                    </p>
                  </div>

                  {/* Open, borderless timeline entry separated cleanly by whitespace & hairline divider */}
                  <div
                    className={`md:pl-9 ${
                      isLast ? '' : 'pb-10 mb-10 sm:pb-12 sm:mb-12 border-b border-[#E0DAD0]'
                    }`}
                  >
                    {/* Mobile date line */}
                    <p className="md:hidden text-[12px] font-mono font-medium text-[#2F4F35] mb-3">
                      {exp.period} · {exp.location}
                    </p>

                    {/* Header row: Logo + Organization/Role + Metric */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <ExperienceLogo item={exp} />
                        <div className="min-w-0 space-y-0.5">
                          <h3 className="font-display text-xl sm:text-[1.35rem] font-bold tracking-tight text-[#161614] leading-snug">
                            {exp.organization}
                          </h3>
                          <p className="text-[14px] font-medium text-[#52504A]">
                            {exp.role}
                          </p>
                        </div>
                      </div>

                      <span className="self-start sm:self-center text-[13px] font-mono font-semibold text-[#1E3B23] whitespace-nowrap shrink-0 tabular-nums">
                        {exp.highlightMetric}
                      </span>
                    </div>

                    {/* Open editorial bullet list with highlighted metrics & terms */}
                    <ul className="mt-4 sm:pl-[62px] space-y-2.5 text-[15px] text-[#3B3934] leading-[1.65] max-w-3xl">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[0.72em] w-2 h-[1.5px] bg-[#2F4F35]/75 shrink-0"
                          />
                          <span>{renderHighlightedBullet(bullet)}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Quiet unboxed metadata line + optional link */}
                    <div className="mt-4 sm:pl-[62px] flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                      <p className="text-xs font-mono text-[#625C50]">
                        {exp.skills.join(' · ')}
                      </p>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#2F4F35] hover:text-[#161614] underline decoration-[#BEA05E]/80 underline-offset-[4px] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{exp.linkLabel ?? 'Visit Link'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
