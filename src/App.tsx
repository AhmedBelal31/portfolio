import { useState } from 'react';
import { PreferencesProvider } from './context/PreferencesContext';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { SpotlightCursor } from './components/SpotlightCursor';
import { KineticMarquee } from './components/KineticMarquee';
import { ResumeModal } from './components/ResumeModal';
import { HeroSection } from './sections/HeroSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { AboutSection } from './sections/AboutSection';
import { ResumeSection } from './sections/ResumeSection';
import { ContactSection } from './sections/ContactSection';
import type { ResumeTrackId } from './types/portfolio';

export default function App() {
  const [activeResume, setActiveResume] = useState<ResumeTrackId | null>(null);

  const handleOpenResume = (track: ResumeTrackId = 'flutter') => {
    setActiveResume(track);
  };

  return (
    <PreferencesProvider>
      <ScrollProgress />
      <SpotlightCursor />
      <Navbar onOpenResume={handleOpenResume} />
      <main>
        <HeroSection onOpenResume={handleOpenResume} />
        <KineticMarquee />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ResumeSection onOpenResume={handleOpenResume} />
      </main>
      <ContactSection onOpenResume={handleOpenResume} />
      <ResumeModal
        activeTrack={activeResume}
        onSelectTrack={setActiveResume}
        onClose={() => setActiveResume(null)}
      />
    </PreferencesProvider>
  );
}
