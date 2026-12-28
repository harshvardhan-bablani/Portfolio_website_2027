import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Copy, Check, FileText, Play, Search, Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS, RESEARCH_ITEM } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchDemo: (projectId: string) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
}

export function CommandPalette({ isOpen, onClose, onLaunchDemo }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const commands: CommandItem[] = useMemo(() => {
    const jump = (hash: string) => {
      onClose();
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    };

    const projectDemos: CommandItem[] = PROJECTS.map((p) => ({
      id: `demo-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.subtitle,
      action: () => {
        onClose();
        onLaunchDemo(p.id);
      },
    }));

    const researchDemo: CommandItem = {
      id: `demo-${RESEARCH_ITEM.id}`,
      group: 'Research',
      label: RESEARCH_ITEM.title,
      hint: RESEARCH_ITEM.status,
      action: () => {
        onClose();
        onLaunchDemo(RESEARCH_ITEM.id);
      },
    };

    return [
      {
        id: 'nav-achievements',
        group: 'Chapters',
        label: 'α · Achievements',
        hint: 'Top 1% Standings',
        action: () => jump('#achievements'),
      },
      {
        id: 'nav-projects',
        group: 'Chapters',
        label: 'β · Projects',
        hint: 'Systems, AI & Hardware',
        action: () => jump('#projects'),
      },
      {
        id: 'nav-experience',
        group: 'Chapters',
        label: 'γ · Experience',
        hint: 'CodeGram · KWoC · Adobe',
        action: () => jump('#experience'),
      },
      {
        id: 'nav-research',
        group: 'Chapters',
        label: 'δ · Research',
        hint: 'NSE Quantitative Study',
        action: () => jump('#research'),
      },
      {
        id: 'nav-skills',
        group: 'Chapters',
        label: 'ε · Skills',
        hint: 'Stack',
        action: () => jump('#skills'),
      },
      {
        id: 'nav-contact',
        group: 'Chapters',
        label: 'Contact',
        hint: 'Get in Touch',
        action: () => jump('#contact'),
      },
      ...projectDemos,
      researchDemo,
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Open Resume PDF',
        hint: 'PDF',
        action: () => {
          onClose();
          window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: copied ? 'Email Copied to Clipboard' : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        action: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          } catch {
            /* noop */
          }
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: 'github.com/harshvardhan-bablani',
        action: () => {
          onClose();
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'LinkedIn',
        action: () => {
          onClose();
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
    ];
  }, [copied, onClose, onLaunchDemo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  if (!isOpen) return null;

  const groups = Array.from(new Set(filtered.map((c) => c.group)));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#161614]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border border-[#C9C5BC] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#D2CFC7]">
          <Search className="w-4 h-4 text-[#52504A] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open resume, or launch a demo…"
            className="flex-1 text-sm text-[#161614] placeholder:text-[#52504A] bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick palette"
            className="p-1 text-[#52504A] hover:text-[#161614] rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2 space-y-3">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#3F3E39]">
              No matching commands for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            groups.map((group) => (
              <div key={group}>
                <p className="px-3 py-1 text-[11px] font-medium text-[#52504A]">{group}</p>
                <div className="space-y-0.5">
                  {filtered
                    .filter((item) => item.group === group)
                    .map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.action}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left rounded-lg hover:bg-[#F2F1EE] transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {item.id.startsWith('demo-') ? (
                            <Play className="w-3.5 h-3.5 text-[#2F4F35] shrink-0" />
                          ) : item.id === 'act-resume' ? (
                            <FileText className="w-3.5 h-3.5 text-[#2F4F35] shrink-0" />
                          ) : item.id === 'act-email' ? (
                            copied ? (
                              <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-[#52504A] shrink-0" />
                            )
                          ) : item.id.startsWith('act-') ? (
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#52504A] shrink-0" />
                          ) : (
                            <Terminal className="w-3.5 h-3.5 text-[#52504A] shrink-0" />
                          )}
                          <span className="text-sm font-medium text-[#161614] truncate">
                            {item.label}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-[#52504A] truncate max-w-[180px] shrink-0">
                          {item.hint}
                        </span>
                      </button>
                    ))}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#F2F1EE] border-t border-[#D2CFC7] flex items-center justify-between text-[11px] text-[#3F3E39]">
          <span>Select an action</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
