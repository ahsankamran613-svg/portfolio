import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/portfolio';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto-opened' | 'error';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const useWeb3Forms = Boolean(SITE_CONFIG.web3formsKey);
    const endpoint = useWeb3Forms
      ? 'https://api.web3forms.com/submit'
      : SITE_CONFIG.formEndpoint;

    if (endpoint) {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 10000);
      try {
        setSubmitState('submitting');
        const payload = useWeb3Forms
          ? {
              access_key: SITE_CONFIG.web3formsKey,
              subject: `Portfolio inquiry from ${name.trim()}`,
              from_name: name.trim(),
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
            }
          : {
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
              _subject: `Portfolio inquiry from ${name.trim()}`,
            };
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitState('sent');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setSubmitState('error');
      } finally {
        window.clearTimeout(timer);
      }
      return;
    }

    // Graceful mailto fallback when no Formspree/Web3Forms endpoint is configured yet
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Ahsan,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`,
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitState('mailto-opened');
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Side: Direct Info & Socials */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)] mb-2">
                  04 · Get In Touch
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
                  Let&apos;s build something dependable.
                </h2>
                <p className="mt-3 text-[15px] sm:text-base text-[var(--text-secondary)] leading-[1.7]">
                  Looking for an AI &amp; Data Science Engineer or Full-Stack ML Engineer? Send a
                  quick note or copy my email directly.
                </p>
              </div>

              {/* Open to Work Pulse */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
                <span className="font-mono-label text-xs font-semibold text-[var(--accent)]">
                  Typically replies within 24 hours
                </span>
              </div>

              {/* Click-to-Copy Email Pill */}
              <div>
                <p className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Direct Email
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group w-full sm:w-auto flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-stage)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] px-2.5 py-1 font-mono-label text-xs font-semibold text-[var(--accent)] shrink-0">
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
                  </span>
                </button>
              </div>

              {/* Social & Resume Buttons */}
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

            {/* Right Side: Clean 3-Field Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-stage)] p-5 sm:p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sara Ahmed"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sara@company.com"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, team, or project you have in mind..."
                    className="w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>

                  {submitState === 'sent' && (
                    <span className="text-xs font-medium text-[var(--accent)]">
                      Message sent! I&apos;ll get back to you soon.
                    </span>
                  )}
                  {submitState === 'mailto-opened' && (
                    <span className="text-xs font-medium text-[var(--accent)]">
                      Opening your email client with a pre-filled draft to {SITE_CONFIG.email}.
                    </span>
                  )}
                  {submitState === 'error' && (
                    <span className="text-xs font-medium text-rose-400">
                      Couldn&apos;t send right now — please copy {SITE_CONFIG.email} directly.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
