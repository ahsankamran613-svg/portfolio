import { motion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';
import type { Theme } from '@/hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-2 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto max-w-[calc(100vw-16px)] flex items-center gap-0.5 sm:gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-1.5 sm:px-3 py-1.5 backdrop-blur-md shadow-[var(--shadow-pill)] transition-colors duration-300 [transform:translateZ(0)]"
      >
        {/* Brand pill */}
        <a
          href="#top"
          className="flex items-center gap-1.5 sm:gap-2 rounded-full px-2 sm:px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors shrink-0"
        >
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[var(--accent)]" />
          </span>
          <span className="font-display tracking-tight text-[13px] sm:text-[15px]">
            {SITE_CONFIG.shortName}
          </span>
        </a>

        <span className="hidden sm:block h-4 w-px bg-[var(--border)]" aria-hidden="true" />

        {/* Scroll-spy links */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] -z-10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        <span className="h-4 w-px bg-[var(--border)] shrink-0" aria-hidden="true" />

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'Mist Light' : 'Obsidian Dark'} mode`}
          className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
        </button>

        {/* Resume CTA */}
        <a
          href={SITE_CONFIG.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
        >
          Resume
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </nav>
    </header>
  );
}
