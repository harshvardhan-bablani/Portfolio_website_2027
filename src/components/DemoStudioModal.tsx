import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, ArrowUpRight, Play, FileCode2 } from 'lucide-react';
import { ALL_DEMOS } from '../data/portfolioData';
import { ChessEngineDemo } from './demos/ChessEngineDemo';
import { FpgaSecretEntranceDemo } from './demos/FpgaSecretEntranceDemo';
import { NseStudyExplorer } from './demos/NseStudyExplorer';
import { RagPipelineInspector } from './demos/RagPipelineInspector';

interface DemoStudioModalProps {
  activeProjectId: string | null;
  initialTab?: 'demo' | 'architecture';
  onSelectProject: (id: string) => void;
  onClose: () => void;
}

export function DemoStudioModal({
  activeProjectId,
  initialTab = 'demo',
  onSelectProject,
  onClose,
}: DemoStudioModalProps) {
  const [activeTab, setActiveTab] = useState<'demo' | 'architecture'>(initialTab);

  useEffect(() => {
    if (!activeProjectId) return;
    setActiveTab(initialTab);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProjectId, initialTab, onClose]);

  if (!activeProjectId) return null;

  const isResearch = activeProjectId === 'nse-research';
  const project = ALL_DEMOS.find((p) => p.id === activeProjectId) ?? ALL_DEMOS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#161614]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-6xl max-h-[92vh] bg-white border border-[#C9C5BC] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 bg-[#F2F1EE] border-b border-[#D2CFC7]">
          {isResearch ? (
            <span className="text-xs font-mono text-[#3F3E39]">
              Research · Quantitative Event Audit
            </span>
          ) : (
            <div className="flex items-center gap-1 p-1 bg-white border border-[#D2CFC7] rounded-lg overflow-x-auto max-w-full">
              {ALL_DEMOS.filter((item) => item.id !== 'nse-research').map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectProject(item.id);
                    setActiveTab('demo');
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    item.id === project.id
                      ? 'bg-[#161614] text-white'
                      : 'text-[#3F3E39] hover:text-[#161614]'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo viewer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#161614] bg-white border border-[#C9C5BC] rounded-lg hover:bg-[#F2F1EE] transition-colors whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#D2CFC7] bg-white">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#3F3E39] mb-1">
              <span className="text-[#2F4F35] font-medium">{project.kind}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.status}</span>
            </div>
            <h3
              id="demo-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#161614] tracking-tight"
            >
              {project.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.architectureNotes && (
              <div className="flex items-center gap-1 p-1 bg-[#F2F1EE] border border-[#D2CFC7] rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('demo')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'demo'
                      ? 'bg-white text-[#161614] shadow-xs'
                      : 'text-[#3F3E39] hover:text-[#161614]'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  Interactive Demo
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('architecture')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'architecture'
                      ? 'bg-white text-[#161614] shadow-xs'
                      : 'text-[#3F3E39] hover:text-[#161614]'
                  }`}
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  Code Notes
                </button>
              </div>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#161614] bg-white border border-[#C9C5BC] rounded-lg hover:bg-[#F2F1EE] transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-white">
          {activeTab === 'architecture' && project.architectureNotes ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[#161614] mb-2">
                    System Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3F3E39]">
                    {project.architectureNotes.overview}
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-[#D2CFC7]">
                  <h4 className="font-sans text-sm font-semibold text-[#161614]">
                    Engineering Decisions
                  </h4>
                  {project.architectureNotes.decisions.map((dec) => (
                    <div
                      key={dec.title}
                      className="p-4 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl"
                    >
                      <h5 className="font-sans text-sm font-semibold text-[#161614] mb-1">
                        {dec.title}
                      </h5>
                      <p className="text-xs leading-relaxed text-[#3F3E39]">{dec.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="p-5 bg-[#161614] text-[#E6E5E0] rounded-xl overflow-x-auto">
                  <div className="flex items-center justify-between text-xs text-[#9A9A94] mb-3 pb-2 border-b border-white/10">
                    <span>{project.architectureNotes.codeSnippetTitle}</span>
                    <span className="font-mono">{project.stack[0]}</span>
                  </div>
                  <pre className="font-mono text-xs leading-relaxed text-[#E6E5E0] overflow-x-auto">
                    <code>{project.architectureNotes.codeSnippet}</code>
                  </pre>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3.5 bg-[#F2F1EE] border border-[#D2CFC7] rounded-xl"
                    >
                      <p className="text-xs text-[#3F3E39]">{m.label}</p>
                      <p className="text-xs font-mono font-semibold text-[#161614] mt-1">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {project.id === 'chess' && <ChessEngineDemo />}
              {project.id === 'fpga' && <FpgaSecretEntranceDemo />}
              {project.id === 'nse-research' && <NseStudyExplorer />}
              {project.id === 'llm-rag' && <RagPipelineInspector />}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
