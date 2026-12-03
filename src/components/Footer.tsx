import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-stage)]/60 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {SITE_CONFIG.headlineLine1} {SITE_CONFIG.headlineLine2}
          </p>
          <p className="text-[13px] text-[var(--text-secondary)] mt-1">
            © 2026 {SITE_CONFIG.name} · {SITE_CONFIG.location}
          </p>
        </div>

        <div className="flex items-center gap-5 text-[13px] font-medium text-[var(--text-secondary)]">
          <a href="#about" className="hover:text-[var(--accent)] transition-colors">
            About
          </a>
          <a href="#stack" className="hover:text-[var(--accent)] transition-colors">
            Stack
          </a>
          <a href="#work" className="hover:text-[var(--accent)] transition-colors">
            Work
          </a>
          <a href="#contact" className="hover:text-[var(--accent)] transition-colors">
            Contact
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
