import { useCallback, useEffect, useState } from 'react';
import { EditorialNav } from './components/EditorialNav';
import { HeroSection } from './components/HeroSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ResearchSection } from './components/ResearchSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { DemoStudioModal } from './components/DemoStudioModal';
import { CommandPalette } from './components/CommandPalette';
import { ProjectShowcasePage } from './components/ProjectShowcasePage';
import { getProjectBySlug, getProjectPath } from './data/portfolioData';

const DEFAULT_TITLE = 'Harshvardhan Bablani — Computer Science & Software Engineering';

function readProjectSlug(pathname: string): string | null {
  const normalized = pathname.replace(/\/+$/, '');
  const match = normalized.match(/^\/projects\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [activeDemoProjectId, setActiveDemoProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const navigate = useCallback((nextPath: string) => {
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    setActiveDemoProjectId(null);
    setPaletteOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
      setActiveDemoProjectId(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const slug = readProjectSlug(pathname);
  const activeProject = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — Interactive Demo | Harshvardhan Bablani`
      : DEFAULT_TITLE;
  }, [activeProject]);

  useEffect(() => {
    if (activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const handleOpenProjectOrResearch = useCallback(
    (id: string) => {
      if (id === 'nse-research') {
        setActiveDemoProjectId('nse-research');
        return;
      }
      navigate(getProjectPath(id));
    },
    [navigate]
  );

  if (activeProject) {
    return (
      <ProjectShowcasePage project={activeProject} onNavigate={navigate} />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F1EE] text-[#161614]">
      <EditorialNav onOpenIndex={() => setPaletteOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <AchievementsSection />
        <ProjectsSection onOpenProjectDemo={handleOpenProjectOrResearch} />
        <ExperienceSection />
        <ResearchSection onOpenResearchDemo={() => setActiveDemoProjectId('nse-research')} />
        <SkillsSection />
        <ContactFooterSection />
      </main>

      <DemoStudioModal
        activeProjectId={activeDemoProjectId}
        onSelectProject={handleOpenProjectOrResearch}
        onClose={() => setActiveDemoProjectId(null)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onLaunchDemo={handleOpenProjectOrResearch}
      />
    </div>
  );
}
