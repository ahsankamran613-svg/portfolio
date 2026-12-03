import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TECH_CATEGORIES, TECH_STACK, type TechCategory } from '@/data/portfolio';
import { BrandIcon } from './BrandIcon';

const ROW_ONE_LOGOS = TECH_STACK.filter((t) => t.featured).slice(0, 12);
const ROW_TWO_LOGOS = TECH_STACK.filter((t) => t.featured).slice(12);

export function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('All');
  const [isVisible, setIsVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return TECH_STACK;
    return TECH_STACK.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const countsByCategory = useMemo(() => {
    const map: Record<TechCategory, number> = {
      All: TECH_STACK.length,
      Languages: 0,
      'AI / ML & Agents': 0,
      'Backend & Data': 0,
      'Frontend & UI': 0,
      'Cloud & DevOps': 0,
    };
    TECH_STACK.forEach((item) => {
      map[item.category] += 1;
    });
    return map;
  }, []);

  return (
    <section ref={sectionRef} id="stack" className="relative py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)] mb-2">
              02 · Tech Stack &amp; Ecosystem
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
              Tools I use to go from raw data to shipped systems.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-sm">
            Hover the floating logo ribbon to pause, or filter all{' '}
            <span className="font-semibold text-[var(--text-primary)]">{TECH_STACK.length}</span>{' '}
            technologies by layer below.
          </p>
        </motion.div>

        {/* Floating Logo Showcase Ribbon */}
        <div className="marquee-wrapper relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-stage)] py-6 mb-8">
          {/* Edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[var(--bg-stage)] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[var(--bg-stage)] to-transparent"
          />

          {/* Row 1 */}
          <div
            style={{ animationPlayState: isVisible ? 'running' : 'paused' }}
            className="flex w-max animate-marquee-left gap-4 mb-4 will-change-transform"
          >
            {[...ROW_ONE_LOGOS, ...ROW_ONE_LOGOS].map((item, idx) => (
              <div
                key={`r1-${item.name}-${idx}`}
                className="flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2.5 shadow-sm hover:border-[var(--accent-border)] transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-stage)]">
                  <BrandIcon iconKey={item.iconKey} size={16} />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)] whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div
            style={{ animationPlayState: isVisible ? 'running' : 'paused' }}
            className="flex w-max animate-marquee-right gap-4 will-change-transform"
          >
            {[...ROW_TWO_LOGOS, ...ROW_TWO_LOGOS].map((item, idx) => (
              <div
                key={`r2-${item.name}-${idx}`}
                className="flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2.5 shadow-sm hover:border-[var(--accent-border)] transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-stage)]">
                  <BrandIcon iconKey={item.iconKey} size={16} />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)] whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center gap-2 mb-6"
        >
          {TECH_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-md shadow-emerald-500/20'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono-label text-[11px] rounded-full px-1.5 py-0.5 ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--bg-stage)] text-[var(--text-secondary)]'
                  }`}
                >
                  {countsByCategory[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtered Chip Grid (lightweight keyed fade without 40-node layout thrashing) */}
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0.65, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        >
          {filteredItems.map((item) => (
            <div
              key={item.name}
              className="group flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-3 hover:border-[var(--accent-border)] hover:-translate-y-0.5 transition-[border-color,transform] duration-150"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-stage)] border border-[var(--border)] group-hover:border-[var(--accent-border)] transition-colors">
                <BrandIcon iconKey={item.iconKey} size={18} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] sm:text-sm font-semibold text-[var(--text-primary)]">
                  {item.name}
                </p>
                <p className="truncate text-[11px] text-[var(--text-muted)]">{item.category}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
