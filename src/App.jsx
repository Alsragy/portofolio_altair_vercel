import { useCallback, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { CareerSection } from './components/CareerSection';
import { CertificateSection } from './components/CertificateSection';
import { HeroCard } from './components/HeroCard';
import { ImageModal } from './components/ImageModal';
import { KpiGrid } from './components/KpiGrid';
import { ProjectSection } from './components/ProjectSection';
import { RoadmapSection } from './components/RoadmapSection';
import { ToolsSection } from './components/ToolsSection';
import { profile } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="relative min-h-dvh overflow-x-clip text-slate-100">
      <AmbientBackground />

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 py-6 sm:gap-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <HeroCard />

        <KpiGrid />

        <ProjectSection onSelectProject={setSelectedProject} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <CertificateSection />
          <ToolsSection />
        </div>

        <CareerSection />

        <RoadmapSection />

        <footer className="pt-4 pb-2 text-center text-xs text-slate-500 sm:text-sm">
          {profile.footer}
        </footer>
      </main>

      <ImageModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}

export default App;
