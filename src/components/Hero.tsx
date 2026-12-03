import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, SITE_CONFIG } from '@/data/portfolio';
import { HeroInteractiveMascot, type HeroCtaCue } from './HeroInteractiveMascot';

export function Hero() {
  const [ctaCue, setCtaCue] = useState<HeroCtaCue>(null);
  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Subtle architectural grid & ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[460px] w-[820px] opacity-80"
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 50% 42%, var(--accent-soft), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
              <span className="font-mono-label text-[11px] sm:text-xs font-semibold text-[var(--accent)] leading-snug">
                {SITE_CONFIG.availability}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2.5 gap-y-0.5 tracking-tight"
            >
              <span className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {SITE_CONFIG.name}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[var(--accent)] font-bold">
                ·
              </span>
              <span className="text-[15px] sm:text-lg font-medium text-[var(--text-secondary)]">
                AI &amp; Data Science Engineer
              </span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="font-display text-4xl sm:text-5xl lg:text-[64px] font-bold leading-[1.08] text-[var(--text-primary)]"
            >
              {SITE_CONFIG.headlineLine1}
              <br />
              <span className="text-[var(--accent)]">{SITE_CONFIG.headlineLine2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="max-w-[50ch] text-[17px] sm:text-lg leading-[1.7] text-[var(--text-secondary)]"
            >
              {SITE_CONFIG.intro}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#work"
                onMouseEnter={() => setCtaCue('projects')}
                onMouseLeave={() => setCtaCue(null)}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm sm:text-[15px] font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors shadow-lg shadow-emerald-500/20"
              >
                Explore 5 Projects
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCtaCue('resume')}
                onMouseLeave={() => setCtaCue(null)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-sm sm:text-[15px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                View Resume
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Quick Credential Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-col gap-2 pt-3 text-sm text-[var(--text-secondary)]"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  {SITE_CONFIG.location}
                </span>
                <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-label text-xs font-semibold text-[var(--accent)]">
                  CGPA {EDUCATION.cgpa}
                </span>
              </div>
              <p className="inline-flex items-start gap-1.5 text-[13.5px] sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>
                  {EDUCATION.degree} · {EDUCATION.institution}
                </span>
              </p>
            </motion.div>
          </div>

          {/* Right Column (5 cols) — Interactive Solar-Gold AI Companion (KODA) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-5"
          >
            <HeroInteractiveMascot ctaCue={ctaCue} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
