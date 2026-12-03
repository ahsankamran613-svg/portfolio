import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { BrandIcon } from './BrandIcon';
import { ProjectPreview } from './ProjectPreview';
import { ProjectVisualStage } from './ProjectVisualStage';

interface ProjectsShowcaseProps {
  onExpandProject: (project: ProjectItem) => void;
}

export function ProjectsShowcase({ onExpandProject }: ProjectsShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const elements = cardRefs.current.filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    let rafId: number | null = null;

    // Pick whichever project card currently spans or sits closest to the upper-middle focus line
    // (works identically regardless of card height, fixing delayed trigger on taller cards like Measured RAG)
    const updateActiveByFocusLine = () => {
      rafId = null;
      const focusY = window.innerHeight * 0.38;
      let bestIdx = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (let i = 0; i < elements.length; i += 1) {
        const rect = elements[i].getBoundingClientRect();
        // If the focus line sits directly inside this card, select it immediately
        if (rect.top <= focusY && rect.bottom >= focusY) {
          bestIdx = i;
          bestDistance = 0;
          break;
        }
        const dist = Math.min(Math.abs(rect.top - focusY), Math.abs(rect.bottom - focusY));
        if (dist < bestDistance) {
          bestDistance = dist;
          bestIdx = i;
        }
      }

      setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveByFocusLine);
      }
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelectProject = (index: number) => {
    setActiveIndex(index);
    const target = cardRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="work" className="relative py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)] mb-2">
            03 · Selected Work (5 Projects)
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
            Real problems, plain results, zero black-box hype.
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[var(--text-secondary)] leading-[1.7]">
            Scroll through each project to see how it works under the hood—click any preview card to
            inspect it up close.
          </p>
        </motion.div>

        {/* Hybrid Sticky Split-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Left Architecture Stage (5 cols on desktop) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-24">
            <ProjectVisualStage
              projects={PROJECTS}
              activeIndex={activeIndex}
              onSelectProject={handleSelectProject}
            />
          </div>

          {/* Scrolling Right Project Cards (7 cols on desktop) */}
          <div className="lg:col-span-7 space-y-8">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-project-index={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`rounded-3xl border bg-[var(--bg-surface)] p-5 sm:p-7 shadow-[var(--shadow-card)] transition-colors duration-300 ${
                    isActive ? 'border-[var(--accent-border)]' : 'border-[var(--border)]'
                  }`}
                >
                  {/* Card Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-label text-xs font-semibold rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] px-2.5 py-0.5 text-[var(--accent)]">
                        {project.indexLabel}
                      </span>
                      <span className="font-mono-label text-xs font-medium text-[var(--text-secondary)]">
                        {project.roleTag}
                      </span>
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/live inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs sm:text-[13px] font-bold text-white ring-1 ring-emerald-300/45 shadow-[0_0_20px_rgba(16,185,129,0.45)] hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 hover:shadow-[0_0_26px_rgba(16,185,129,0.65)] transition-all"
                        >
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                          </span>
                          Live Site
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                        </a>
                      )}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-stage)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-stage)] px-3 py-1.5 text-xs text-[var(--text-muted)]">
                          <Lock className="h-3 w-3" />
                          FYP · Demo on request
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Plain-English Headline */}
                  <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] sm:text-base font-medium text-[var(--text-primary)] leading-relaxed">
                    {project.plainHeadline}
                  </p>

                  {/* 16:10 Clickable Preview */}
                  <div className="my-5">
                    <ProjectPreview
                      project={project}
                      onExpand={() => onExpandProject(project)}
                    />
                  </div>

                  {/* Easy-Word Stat Pills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stats.map((stat) => (
                      <span
                        key={stat.label}
                        className={`rounded-full px-3 py-1 font-mono-label text-xs font-semibold border ${
                          stat.highlight
                            ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                            : 'bg-[var(--bg-stage)] border-[var(--border-strong)] text-[var(--text-primary)]'
                        }`}
                      >
                        {stat.label}
                      </span>
                    ))}
                  </div>

                  {/* Plain-English Summary + 3 Impact Bullets */}
                  <p className="text-[15px] text-[var(--text-secondary)] leading-[1.7] mb-4">
                    {project.summary}
                  </p>

                  <ul className="space-y-2.5 text-[15px] text-[var(--text-secondary)] leading-[1.7] mb-5">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Row */}
                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--border)]">
                    {project.tech.map((t) => (
                      <span
                        key={t.name}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-stage)] px-2.5 py-1 text-xs sm:text-[13px] font-medium text-[var(--text-primary)]"
                      >
                        <BrandIcon iconKey={t.iconKey} size={14} />
                        {t.name}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
