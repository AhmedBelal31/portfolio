import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { SpotlightCursor } from './components/SpotlightCursor';
import { KineticMarquee } from './components/KineticMarquee';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { SkillsSection } from './sections/SkillsSection';
import { ContactSection } from './sections/ContactSection';

export default function App() {
  return (
    <>
      <ScrollProgress />
      <SpotlightCursor />
      <Navbar />
      <main>
        <HeroSection />
        <KineticMarquee />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
      </main>
      <ContactSection />
    </>
  );
}
