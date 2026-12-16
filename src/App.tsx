import { PreferencesProvider } from './context/PreferencesContext';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { SpotlightCursor } from './components/SpotlightCursor';
import { KineticMarquee } from './components/KineticMarquee';
import { HeroSection } from './sections/HeroSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';

export default function App() {
  return (
    <PreferencesProvider>
      <ScrollProgress />
      <SpotlightCursor />
      <Navbar />
      <main>
        <HeroSection />
        <KineticMarquee />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
      </main>
      <ContactSection />
    </PreferencesProvider>
  );
}
