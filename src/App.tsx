import { AboutSection } from './components/About/AboutSection';
import { ContactSection } from './components/Contact/ContactSection';
import { ExperienceSection } from './components/Experience/ExperienceSection';
import { Footer } from './components/Footer/Footer';
import { PersistentGlobe } from './components/Globe/PersistentGlobe';
import { HeroSection } from './components/Hero/HeroSection';
import { Navbar } from './components/Navbar/Navbar';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollProgressRef } from './hooks/useScrollProgress';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection();
  const scrollProgressRef = useScrollProgressRef();
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen text-[var(--text-primary)] selection:bg-[var(--copper)] selection:text-[#FAF6EF]">
      {/* Single persistent 3D WebGL Connected Globe behind the entire page */}
      <PersistentGlobe
        theme={theme}
        reducedMotion={reducedMotion}
        scrollProgressRef={scrollProgressRef}
      />

      {/* Persistent floating desktop & mobile navbar */}
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Continuous single-page scrollable experience with 4 main sections */}
      <main id="main-content" className="relative z-10">
        <HeroSection theme={theme} reducedMotion={reducedMotion} />
        <AboutSection reducedMotion={reducedMotion} />
        <ExperienceSection reducedMotion={reducedMotion} />
        <ContactSection reducedMotion={reducedMotion} />
      </main>

      <Footer />
    </div>
  );
}
