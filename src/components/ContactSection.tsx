import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SITE_CONFIG.email,
)}&su=${encodeURIComponent('Opportunity / Inquiry for Muhammad Ahsan Kamran')}`;

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_CONFIG.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-10 shadow-[var(--shadow-card)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Side: Heading & Availability */}
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                04 · Get In Touch
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                Let&apos;s build something dependable.
              </h2>
              <p className="max-w-xl text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                Looking for an AI &amp; Data Science Engineer or Full-Stack ML Engineer? Click my
                email to compose directly in Gmail, or copy it in one click.
              </p>

              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
                <span className="font-mono-label text-xs text-[var(--accent)]">
                  Typically replies within 24 hours · {SITE_CONFIG.location}
                </span>
              </div>
            </div>

            {/* Right Side: Direct Gmail Action + Copy + Socials */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Direct Email (Opens Gmail)
                </p>
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-stage)] p-2 pl-4 hover:border-[var(--accent)] transition-colors">
                  <a
                    href={GMAIL_COMPOSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 min-w-0 py-1.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                    title="Compose email in Gmail"
                  >
                    <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)] px-3 py-1.5 font-mono-label text-[11px] text-[var(--accent)] hover:border-[var(--accent)] transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-stage)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-stage)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  Resume PDF
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
