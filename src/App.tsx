import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '@/data/portfolio';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { useTheme } from '@/hooks/useTheme';
import { AboutBento } from '@/components/AboutBento';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { LightboxModal } from '@/components/LightboxModal';
import { Navbar } from '@/components/Navbar';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import { TechStack } from '@/components/TechStack';
import { VibratingCursor } from '@/components/VibratingCursor';

const SECTION_IDS = ['about', 'stack', 'work', 'contact'];

export default function App() {
  const { theme, toggleTheme, isTransitioning } = useTheme();
  const activeSection = useScrollSpy(SECTION_IDS);
  const [expandedProject, setExpandedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <VibratingCursor />

      {/* Silky Curtain Transition Overlay on Theme Toggle */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            aria-hidden="true"
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.92 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 0.96 }}
            exit={{ clipPath: 'inset(100% 0 0 0)', opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-50 bg-gradient-to-b from-emerald-500/25 via-[var(--bg-canvas)] to-[var(--bg-canvas)] backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <AboutBento />
        <TechStack />
        <ProjectsShowcase onExpandProject={setExpandedProject} />
        <ContactSection />
      </main>

      <Footer />

      <LightboxModal project={expandedProject} onClose={() => setExpandedProject(null)} />
    </div>
  );
}
