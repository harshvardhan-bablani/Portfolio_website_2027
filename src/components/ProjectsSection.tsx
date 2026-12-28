import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { getProjectPath, PROJECTS, type DemoId } from '../data/portfolioData';
import {
  ChessEngineVisual,
  FpgaCircuitVisual,
  RagNeuralVisual,
} from './ProjectVisuals';

interface ProjectsSectionProps {
  onOpenProjectDemo: (projectId: string) => void;
}

const ACTION_LABEL: Record<string, string> = {
  chess: 'Launch Search Demo',
  fpga: 'Launch RTL Simulator',
  'llm-rag': 'Explore Lawscope',
};

function ProjectVisual({ id }: { id: DemoId }) {
  if (id === 'chess') return <ChessEngineVisual />;
  if (id === 'llm-rag') return <RagNeuralVisual />;
  return <FpgaCircuitVisual />;
}

export function ProjectsSection({ onOpenProjectDemo }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-16 sm:py-20 bg-[#F2F1EE]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161614]">
            <span className="font-greek italic text-[#2F4F35] mr-2 font-semibold">β.</span>
            Projects
          </h2>
          <p className="text-[13px] sm:text-sm font-medium text-[#2F4F35]">
            Interactive demos built into every project
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#FAF9F7] border border-[#C7C1B5] rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#2F4F35] hover:shadow-[0_18px_36px_-22px_rgba(22,36,24,0.28)] transition-all duration-200"
            >
              <div>
                {/* Dedicated visual emblem header */}
                <a
                  href={getProjectPath(project.id)}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    onOpenProjectDemo(project.id);
                  }}
                  aria-label={`Open ${project.title} demo page`}
                  className="block w-full h-52 sm:h-56 border-b border-[#D5CFC2] bg-[#F1ECE1] overflow-hidden cursor-pointer focus:outline-none"
                >
                  <ProjectVisual id={project.id} />
                </a>

                {/* Generous project body */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between text-[13px] text-[#52504A]">
                    <span className="font-semibold text-[#2F4F35]">
                      {project.kind}
                    </span>
                    <span className="font-mono tabular-nums">{project.status}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-[1.35rem] sm:text-[1.45rem] font-bold tracking-tight text-[#161614] leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] sm:text-[15.5px] leading-relaxed text-[#3F3E39]">
                      {project.summary}
                    </p>
                  </div>

                  <dl className="grid grid-cols-3 gap-3 pt-4 border-t border-[#D6D1C6]">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="min-w-0">
                        <dt className="text-xs text-[#52504A] truncate">{m.label}</dt>
                        <dd className="text-[13px] font-mono font-medium text-[#161614] mt-0.5 truncate">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 bg-[#F4F2EC] border-t border-[#D6D1C6] flex items-center justify-between gap-3">
                <a
                  href={getProjectPath(project.id)}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    onOpenProjectDemo(project.id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium text-white bg-[#2F4F35] rounded-md hover:bg-[#161614] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {project.id === 'llm-rag' ? (
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                  <span>{ACTION_LABEL[project.id] ?? 'Open Demo'}</span>
                </a>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#3F3E39] hover:text-[#161614] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
