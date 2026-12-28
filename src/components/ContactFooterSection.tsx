import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { OliveLaurelMark } from './GreekAccents';
import { SkillBrandIcon } from './SkillBrandIcons';

function LinkedInMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        d="M8.1 10.2V17.4H5.6V10.2H8.1ZM6.85 6.4C7.72 6.4 8.3 6.97 8.3 7.72C8.3 8.45 7.72 9.04 6.83 9.04H6.81C5.96 9.04 5.4 8.45 5.4 7.72C5.4 6.97 5.98 6.4 6.85 6.4ZM18.6 13.27V17.4H16.1V13.55C16.1 12.58 15.75 11.92 14.88 11.92C14.22 11.92 13.83 12.37 13.65 12.8C13.59 12.95 13.57 13.17 13.57 13.38V17.4H11.07C11.07 17.4 11.1 10.88 11.07 10.2H13.57V11.22C13.9 10.71 14.49 9.98 15.83 9.98C17.48 9.98 18.6 11.06 18.6 13.27Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ContactFooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="py-16 sm:py-20 bg-[#F2F1EE]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-6">
          {/* Corner section heading matching portfolio rhythm */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161614]">
              <span className="font-greek italic text-[#2F4F35] mr-2 font-semibold">
                ζ.
              </span>
              Contact
            </h2>
            <span className="text-[13px] font-mono text-[#52504A]">
              {PROFILE.location}
            </span>
          </div>

          {/* Simplified double-framed classical contact card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FCFBF7] border border-[#B7AC96] rounded-[3px] p-2 sm:p-2.5 shadow-[0_12px_28px_-22px_rgba(24,22,16,0.3)]"
          >
            <div className="border border-[#D8CEBB] rounded-[2px] overflow-hidden">
              <div
                aria-hidden="true"
                className="h-[2.5px] w-full bg-gradient-to-r from-[#9C8244] via-[#D2B46E] to-[#9C8244]"
              />

              <div className="divide-y divide-[#DFD6C4]">
                {/* Email */}
                <div className="px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-[4px] bg-[#F3EFE6] border border-[#D1C8B6] flex items-center justify-center shrink-0"
                    >
                      <Mail className="w-4 h-4 text-[#213E27]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-medium text-[#5A5447]">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block text-[15px] font-semibold text-[#161814] hover:text-[#2F4F35] transition-colors truncate"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1F2420] bg-[#F5F1E8] border border-[#C7BFA9] rounded-[4px] hover:border-[#2F4F35] transition-colors shrink-0 whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2F4F35]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="px-5 py-4 sm:px-7 sm:py-5 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-[4px] bg-[#F3EFE6] border border-[#D1C8B6] flex items-center justify-center shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#213E27]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-medium text-[#5A5447]">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="block font-mono text-[15px] font-medium tabular-nums text-[#161814] hover:text-[#2F4F35] transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                {/* Social profiles with brand logos */}
                <div className="px-5 py-4 sm:px-7 sm:py-5 bg-[#F6F2EA]/75 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3 bg-[#FCFBF7] border border-[#CEC5B2] rounded-[4px] hover:border-[#2F4F35] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3 min-w-0">
                      <SkillBrandIcon name="GitHub" className="w-5 h-5 shrink-0" />
                      <span className="text-[14.5px] font-semibold text-[#161814] group-hover:text-[#2F4F35] transition-colors">
                        GitHub
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#5A5447] group-hover:text-[#2F4F35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3 bg-[#FCFBF7] border border-[#CEC5B2] rounded-[4px] hover:border-[#2F4F35] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3 min-w-0">
                      <LinkedInMark className="w-5 h-5 shrink-0" />
                      <span className="text-[14.5px] font-semibold text-[#161814] group-hover:text-[#2F4F35] transition-colors">
                        LinkedIn
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#5A5447] group-hover:text-[#2F4F35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-[#EAE6DD] border-t border-[#CFC7B7] py-7">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-[#45433D]">
          <span className="inline-flex items-center gap-2 font-medium text-[#161814]">
            <OliveLaurelMark className="w-4 h-4 text-[#2F4F35]" />
            <span>{PROFILE.name}</span>
          </span>
          <span className="font-greek italic text-[15px] text-[#524E44]">
            {PROFILE.location}
          </span>
        </div>
      </footer>
    </>
  );
}
