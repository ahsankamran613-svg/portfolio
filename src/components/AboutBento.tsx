import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Briefcase, Compass, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '@/data/portfolio';
import { BrandIcon } from './BrandIcon';

export function AboutBento() {
  const internship = EXPERIENCE[0];

  return (
    <section id="about" className="relative py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)] mb-2">
            01 · Background &amp; Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
            Built on data science fundamentals, proven in real systems.
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[var(--text-secondary)] leading-[1.7]">
            I care about AI that works outside notebooks—measurable accuracy, clear safety locks,
            and interfaces anyone on a team can understand at a glance.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Education & Coursework (5 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-7 shadow-[var(--shadow-card)]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Education
                </div>
                <span className="font-mono-label text-xs font-medium text-[var(--text-secondary)]">
                  {EDUCATION.graduation}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                {EDUCATION.institution}
              </h3>
              <p className="text-[15px] text-[var(--text-secondary)] mt-1">{EDUCATION.campus}</p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                  {EDUCATION.degree}
                </span>
                <span className="rounded-full bg-[var(--bg-stage)] border border-[var(--border-strong)] px-3 py-0.5 font-mono-label text-xs font-semibold text-[var(--accent)]">
                  CGPA {EDUCATION.cgpa}
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION.courses.map((course) => (
                    <span
                      key={course}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-stage)] px-3 py-1.5 text-[13px] font-medium text-[var(--text-secondary)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Right Column (7 cols) stacked: Experience + Certifications */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Card 2: Experience */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="rounded-3xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-7 shadow-[var(--shadow-card)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  <Briefcase className="h-3.5 w-3.5" />
                  Industry Experience
                </div>
                <span className="font-mono-label text-xs font-medium text-[var(--text-secondary)]">
                  {internship.period}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-display text-xl sm:text-[22px] font-bold text-[var(--text-primary)] leading-snug">
                  {internship.company}
                </h3>
                <p className="text-sm font-semibold text-[var(--accent)]">
                  {internship.role} · {internship.location}
                </p>
              </div>

              <ul className="mt-4 space-y-3 text-[15px] text-[var(--text-secondary)] leading-[1.7]">
                {internship.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>

            {/* Card 3: Certifications */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="rounded-3xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-7 shadow-[var(--shadow-card)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  <Award className="h-3.5 w-3.5" />
                  Certifications
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[var(--text-secondary)]">
                  <BrandIcon iconKey="anthropic" size={14} />
                  <span>Anthropic · Claude Academy</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {CERTIFICATIONS.map((cert) => {
                  const hasUrl = Boolean(cert.url);
                  const CardTag = hasUrl ? 'a' : 'div';
                  return (
                    <CardTag
                      key={cert.title}
                      {...(hasUrl
                        ? {
                            href: cert.url,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            'aria-label': `Verify ${cert.title} certificate on Anthropic Claude Academy`,
                          }
                        : {})}
                      className="group rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-stage)] p-4 sm:p-5 flex flex-col justify-between hover:border-[var(--accent-border)] hover:-translate-y-0.5 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[var(--text-primary)] mb-2.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border)]">
                              <BrandIcon iconKey="anthropic" size={14} />
                            </span>
                            <span className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] truncate">
                              Verified
                            </span>
                          </div>
                          {hasUrl && (
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          )}
                        </div>
                        <h4 className="text-[15px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] leading-snug transition-colors">
                          {cert.title}
                        </h4>
                      </div>
                      <div className="mt-3 space-y-2.5">
                        <p className="text-[13.5px] sm:text-sm text-[var(--text-secondary)] leading-[1.6]">
                          {cert.focus}
                        </p>
                        {hasUrl && (
                          <span className="inline-flex items-center gap-1 font-mono-label text-xs font-semibold text-[var(--accent)]">
                            View certificate
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    </CardTag>
                  );
                })}
              </div>
            </motion.article>
          </div>

          {/* Card 4: Full-Width Focus Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-12 rounded-3xl border border-[var(--border)] bg-[var(--bg-stage)] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-start sm:items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)]">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[15px] font-semibold text-[var(--text-primary)]">
                  What I love building
                </p>
                <p className="mt-0.5 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                  Honest AI tools that cite their sources, self-checking workflows that catch their
                  own bugs, and clean dashboards anyone can use.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {['Honest RAG', 'Self-Checking Agents', 'Safe Cloud Ops', 'Live Forecasting'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono-label text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
