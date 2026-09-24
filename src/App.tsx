import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import ScrollProgressBar from './components/ScrollProgressBar';
import SectionDivider from './components/SectionDivider';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import AchievementsEducation from './components/AchievementsEducation';
import ContactFooter from './components/ContactFooter';
import ResumeModal from './components/ResumeModal';

function PortfolioApp() {
  const [loaded, setLoaded] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[var(--color-canvas)] text-slate-100 selection:bg-amber-400/20 selection:text-amber-200 transition-colors duration-500">
      {/* Custom magnetic cursor on desktop */}
      <CustomCursor />

      {/* Subtle horizontal scroll progress indicator */}
      <ScrollProgressBar />

      {/* Initial load choreography */}
      <Preloader onComplete={() => setLoaded(true)} />

      {/* Floating 3-Zone Navigation */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Experience Flow */}
      <main>
        {/* Hero Section with 3D Abstract Object */}
        <Hero loaded={loaded} onOpenResume={() => setIsResumeOpen(true)} />

        {/* Section Divider: Hero -> About */}
        <SectionDivider chapter="02" label="ABOUT & PHILOSOPHY" />

        {/* Editorial About Section */}
        <About onOpenResume={() => setIsResumeOpen(true)} />

        {/* Section Divider: About -> Skills */}
        <SectionDivider chapter="03" label="SKILLS & SYSTEM" />

        {/* Interactive 3D Skills Constellation */}
        <Skills />

        {/* Section Divider: Skills -> Experience */}
        <SectionDivider chapter="04" label="EXPERIENCE" />

        {/* Immersive Experience Section */}
        <Experience />

        {/* Section Divider: Experience -> Projects */}
        <SectionDivider chapter="05" label="SELECTED WORK" />

        {/* Selected Work Full-Screen Showcase */}
        <Projects />

        {/* Section Divider: Projects -> Achievements & Education */}
        <SectionDivider chapter="06" label="ACHIEVEMENTS & EDUCATION" />

        {/* Achievements & Academic Background */}
        <AchievementsEducation />
      </main>

      {/* Section Divider: Education -> Contact */}
      <SectionDivider chapter="07" label="INITIATE CONVERSATION" />

      {/* Dramatic Contact Finale & Minimal Footer */}
      <ContactFooter onOpenResume={() => setIsResumeOpen(true)} />

      {/* Interactive Official Resume Modal with Download & Print */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

