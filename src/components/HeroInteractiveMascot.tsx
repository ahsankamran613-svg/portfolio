import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Brain, Hand, Sparkles, Zap } from 'lucide-react';

export type HeroCtaCue = 'projects' | 'resume' | null;

type KodaMood =
  | 'idle'
  | 'hover'
  | 'happy'
  | 'purr'
  | 'spark'
  | 'think'
  | 'supernova'
  | 'drag'
  | 'dizzy'
  | 'sleepy';

interface Particle {
  id: number;
  dx: number;
  dy: number;
  char: string;
  color: string;
}

interface HeroInteractiveMascotProps {
  ctaCue?: HeroCtaCue;
}

// Interleaved round-robin across all 5 projects (4 top highlights per project = 20 distinct live actions)
const PROJECT_ACTION_QUIPS = [
  // Round 1 — Headline achievements
  'Rentillect: lifted Roman Urdu legal search from 42% → 91% accuracy ⚖️',
  'DataGenie: turning plain English into verified SQL & Plotly charts 📊',
  'SkyCast: competing 5 models (PyTorch LSTM to SARIMAX) for Lahore AQI 🌤️',
  'Measured RAG: 100% source hit rate across 50 automated benchmark Qs 🎯',
  'KubeHeal: watching 8 Kubernetes workload types for live pod crashes ☸️',

  // Round 2 — Safety, guardrails & reliability
  'Rentillect: 100% contract safety audit with 0 private data leaks 🔒',
  'DataGenie: blocking unsafe writes with a read-only SQL firewall 🛡️',
  'SkyCast: explaining every forecast shift live with SHAP & LIME 🔍',
  'Measured RAG: hybrid search beat reranking (98.2%) & ran ~2× faster ⚡',
  'KubeHeal: 3-layer safety lock — read-only RBAC, zero live edits 🔐',

  // Round 3 — Smart AI & automation depth
  'Rentillect: verifying Pakistani CNIC IDs with OpenCV + Gemini Vision 🪪',
  'DataGenie: self-fixing broken SQL up to 3× with Groq auto-failover 🔁',
  'SkyCast: 4 LangGraph helpers writing smog & heatwave health alerts 🩺',
  'Measured RAG: 100% honest refusal — never invents missing policy facts 📚',
  'KubeHeal: diagnosing OOMKilled pods via strictly read-only MCP tools 🩺',

  // Round 4 — Scale, speed & production engineering
  'Rentillect: serving 9 rental & legal modules across 6 regions in <1s ⚡',
  'DataGenie: spotting hidden anomalies with IsolationForest (212 tests!) 🧪',
  'SkyCast: catching model drift & auto-retraining via GitHub Actions 🔄',
  'Measured RAG: cutting latency from 7.6s → 4.2s with 100% faithfulness 🚀',
  'KubeHeal: opening clean GitHub PRs with memory-capped YAML diffs 🔀',
];

const THINK_ACTIONS = [
  'SkyCast: running SHAP & LIME to explain Lahore AQI shifts...',
  'Measured RAG: grading 50 benchmark questions with Ragas...',
  'DataGenie: auditing SQL queries & IsolationForest anomalies...',
  'KubeHeal: checking 3-layer RBAC locks across 8 K8s workloads...',
  'Rentillect: verifying CNIC & matching 6 regional tenancy laws...',
  'SkyCast: comparing PyTorch LSTM vs SARIMAX vs RandomForest...',
  'Measured RAG: benchmarking BM25 vs Dense vs Hybrid RRF speed...',
  'DataGenie: testing Python AST chart sandbox against unsafe code...',
  'KubeHeal: simulating OOMKilled crash & drafting GitHub PR diff...',
  'Rentillect: running zero-PII adversarial audit across 12 contracts...',
];

const WAVE_GREETINGS = [
  'Hi! I’m KODA — click me to tour 20 live highlights across Ahsan’s 5 projects 👋',
  'Rentillect’s bilingual AI is answering in <1s & KubeHeal is guarding K8s ✨',
  'SkyCast is tracking 8 live Lahore metrics & DataGenie passed 212 tests 👋',
  'Measured RAG hit 100% faithfulness — click me for more live project stats ⚡',
];

const SUPERNOVA_FLEXES = [
  'ALL 5 SYSTEMS LIVE ⚡ 91% Urdu AI · 212 Tests · 98.2% RAG · 0 K8s Edits!',
  'SUPERNOVA ⚡ <1s GPU Search · 5 ML Models · 4.2s Hybrid RAG · 3 Safety Locks!',
  'MAX POWER ⚡ 100% Contract Audit · 3× Self-Fixing SQL · Auto-Retrain CI!',
];

const ORBIT_BADGES = [
  { label: 'PyTorch', x: '4%', y: '28%', delay: 0, depth: 1.2 },
  { label: 'RAG', x: '82%', y: '26%', delay: 0.8, depth: 0.9 },
  { label: 'LangGraph', x: '4%', y: '74%', delay: 1.5, depth: 1.35 },
  { label: 'MCP', x: '82%', y: '66%', delay: 0.4, depth: 1.05 },
  { label: 'K8s', x: '76%', y: '84%', delay: 2.0, depth: 0.85 },
];

export function HeroInteractiveMascot({ ctaCue = null }: HeroInteractiveMascotProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const moodTimeoutRef = useRef<number | null>(null);
  const idleTimeoutRef = useRef<number | null>(null);
  const clickTimestampsRef = useRef<number[]>([]);
  const quipIndexRef = useRef(0);
  const thinkIndexRef = useRef(0);
  const waveIndexRef = useRef(0);
  const supernovaIndexRef = useRef(0);
  const particleIdRef = useRef(0);
  const isVisibleRef = useRef(true);
  const stageCenterRef = useRef({ cx: 0, cy: 0 });
  const wasDraggingRef = useRef(false);

  // Petting stroke detector (counts directional reversals over KODA's head)
  const petLastXRef = useRef<number | null>(null);
  const petDirRef = useRef<number>(0);
  const petFlipsRef = useRef<number>(0);
  const petResetTimerRef = useRef<number | null>(null);

  const [isInView, setIsInView] = useState(true);
  const [mood, setMood] = useState<KodaMood>('idle');
  const [isBlinking, setIsBlinking] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const [speech, setSpeech] = useState('Meet KODA — drag, pet, or boop me ✨');
  const [interactions, setInteractions] = useState(0);
  const [spinAngle, setSpinAngle] = useState(0);
  const [hopTrigger, setHopTrigger] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);

  // Multi-layer nested spring physics:
  // Layer 1 (card & body): heavier, organic lag
  // Layer 2 (eyes & pupils): snappy, alert micro-tracking
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const bodySpringX = useSpring(rawX, { stiffness: 95, damping: 17, mass: 0.75 });
  const bodySpringY = useSpring(rawY, { stiffness: 95, damping: 17, mass: 0.75 });

  const eyeSpringX = useSpring(rawX, { stiffness: 250, damping: 20, mass: 0.4 });
  const eyeSpringY = useSpring(rawY, { stiffness: 250, damping: 20, mass: 0.4 });

  const cardRotateX = useTransform(bodySpringY, [-1, 1], [6, -6]);
  const cardRotateY = useTransform(bodySpringX, [-1, 1], [-6, 6]);
  const bodyShiftX = useTransform(bodySpringX, [-1, 1], [-9, 9]);
  const bodyShiftY = useTransform(bodySpringY, [-1, 1], [-6, 6]);
  const headRotate = useTransform(bodySpringX, [-1, 1], [-8, 8]);
  const eyeOffsetX = useTransform(eyeSpringX, [-1, 1], [-12, 12]);
  const eyeOffsetY = useTransform(eyeSpringY, [-1, 1], [-8, 8]);
  const handOffsetX = useTransform(bodySpringX, [-1, 1], [-5, 5]);
  const handOffsetY = useTransform(bodySpringY, [-1, 1], [-5, 5]);
  const bubbleShiftX = useTransform(bodySpringX, [-1, 1], [-10, 10]);
  const bubbleShiftY = useTransform(bodySpringY, [-1, 1], [-7, 7]);

  const resetSleepTimer = useCallback(() => {
    if (idleTimeoutRef.current) window.clearTimeout(idleTimeoutRef.current);
    idleTimeoutRef.current = window.setTimeout(() => {
      if (!isVisibleRef.current) return;
      setMood((curr) => {
        if (curr === 'idle') {
          setSpeech('Low-power nap... hover or boop to wake 💤');
          return 'sleepy';
        }
        return curr;
      });
    }, 15000);
  }, []);

  // Viewport culling + cached stage center (zero getBoundingClientRect calls on pointermove)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateCenter = () => {
      const rect = el.getBoundingClientRect();
      stageCenterRef.current = {
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
      };
    };

    updateCenter();

    let scrollRaf: number | null = null;
    const handleViewportChange = () => {
      if (scrollRaf === null) {
        scrollRaf = window.requestAnimationFrame(() => {
          scrollRaf = null;
          if (isVisibleRef.current) updateCenter();
        });
      }
    };

    window.addEventListener('resize', handleViewportChange, { passive: true });
    window.addEventListener('scroll', handleViewportChange, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visibleNow = Boolean(entries[0]?.isIntersecting);
          isVisibleRef.current = visibleNow;
          setIsInView(visibleNow);
          if (visibleNow) updateCenter();
        },
        { threshold: 0.05 },
      );
      observer.observe(el);
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange);
      if (scrollRaf !== null) window.cancelAnimationFrame(scrollRaf);
    };
  }, []);

  // Global cursor look-at + proximity excitement (uses cached bounds -> zero layout reflow)
  useEffect(() => {
    if (prefersReducedMotion) return;
    resetSleepTimer();

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisibleRef.current) return;
      const { cx, cy } = stageCenterRef.current;
      if (cx === 0 && cy === 0) return;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      const nx = Math.max(-1, Math.min(1, dx / (window.innerWidth * 0.42)));
      const ny = Math.max(-1, Math.min(1, dy / (window.innerHeight * 0.42)));
      rawX.set(nx);
      rawY.set(ny);

      const dist = Math.hypot(dx, dy);
      const nearNow = dist < 210;
      setIsNear((prev) => (prev === nearNow ? prev : nearNow));

      if (nearNow) {
        setMood((curr) => {
          if (curr === 'sleepy') {
            setSpeech('Whoa—I’m awake! Ready to build ⚡');
            return 'idle';
          }
          return curr;
        });
        resetSleepTimer();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (idleTimeoutRef.current) window.clearTimeout(idleTimeoutRef.current);
    };
  }, [prefersReducedMotion, rawX, rawY, resetSleepTimer]);

  // Hero CTA micro-copy awareness: KODA glances left & reacts when hovering Hero buttons
  useEffect(() => {
    if (ctaCue === 'projects') {
      rawX.set(-0.95);
      rawY.set(0.35);
      setSpeech('Ooh — check out Rentillect, SkyCast & KubeHeal!');
      setMood((curr) => (curr === 'sleepy' || curr === 'idle' ? 'hover' : curr));
    } else if (ctaCue === 'resume') {
      rawX.set(-0.85);
      rawY.set(0.45);
      setSpeech('Fresh PDF resume — opens straight up 📄');
      setMood((curr) => (curr === 'sleepy' || curr === 'idle' ? 'hover' : curr));
    } else {
      setMood((curr) => (curr === 'hover' ? 'idle' : curr));
    }
  }, [ctaCue, rawX, rawY]);

  // Natural periodic eye blink (double-blink occasionally for organic life)
  useEffect(() => {
    if (prefersReducedMotion) return;
    let blinkTimer: number;
    let unblinkTimer: number;

    const scheduleBlink = () => {
      const nextIn = 2400 + Math.random() * 2900;
      blinkTimer = window.setTimeout(() => {
        if (!isVisibleRef.current) {
          scheduleBlink();
          return;
        }
        setIsBlinking(true);
        unblinkTimer = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 135);
      }, nextIn);
    };

    scheduleBlink();
    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(unblinkTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (moodTimeoutRef.current) window.clearTimeout(moodTimeoutRef.current);
      if (petResetTimerRef.current) window.clearTimeout(petResetTimerRef.current);
    };
  }, []);

  const spawnParticles = useCallback((count: number, chars: string[], palette?: string[]) => {
    const colors = palette ?? ['#fbbf24', '#f59e0b', '#c084fc', '#fde68a'];
    const batch: Particle[] = Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 58 + Math.random() * 48;
      return {
        id: ++particleIdRef.current,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 14,
        char: chars[i % chars.length],
        color: colors[i % colors.length],
      };
    });
    setParticles((prev) => [...prev.slice(-12), ...batch]);
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !batch.some((b) => b.id === p.id)));
    }, 860);
  }, []);

  const triggerTemporaryMood = useCallback(
    (nextMood: KodaMood, message: string, durationMs: number) => {
      if (moodTimeoutRef.current) window.clearTimeout(moodTimeoutRef.current);
      setMood(nextMood);
      setSpeech(message);
      resetSleepTimer();
      moodTimeoutRef.current = window.setTimeout(() => {
        setMood('idle');
      }, durationMs);
    },
    [resetSleepTimer],
  );

  const triggerSupernova = useCallback(() => {
    setSpinAngle((a) => a + 360);
    setHopTrigger((h) => h + 1);
    setInteractions((n) => n + 1);
    const flex = SUPERNOVA_FLEXES[supernovaIndexRef.current % SUPERNOVA_FLEXES.length];
    supernovaIndexRef.current += 1;
    spawnParticles(10, ['⚡', '✦', '★', '◆', '1', '0'], ['#fde047', '#c084fc', '#fb923c', '#f59e0b']);
    triggerTemporaryMood('supernova', flex, 3000);
  }, [spawnParticles, triggerTemporaryMood]);

  const handleMascotClick = () => {
    if (wasDraggingRef.current) {
      wasDraggingRef.current = false;
      return;
    }

    const now = Date.now();
    clickTimestampsRef.current = [...clickTimestampsRef.current.filter((t) => now - t < 750), now];
    setInteractions((n) => n + 1);
    setHopTrigger((h) => h + 1);

    if (clickTimestampsRef.current.length >= 3) {
      clickTimestampsRef.current = [];
      setSpinAngle((a) => a + 360);
      const flex = SUPERNOVA_FLEXES[supernovaIndexRef.current % SUPERNOVA_FLEXES.length];
      supernovaIndexRef.current += 1;
      spawnParticles(10, ['⚡', '✦', '★', '◆', '1', '0'], ['#fde047', '#c084fc', '#fb923c']);
      triggerTemporaryMood('supernova', flex, 3000);
      return;
    }

    if (clickTimestampsRef.current.length === 2) {
      spawnParticles(6, ['✦', '★', '⚡'], ['#fde047', '#f59e0b', '#c084fc']);
      triggerTemporaryMood('spark', 'KubeHeal & SkyCast warming up... one more click!', 1800);
      return;
    }

    const quip = PROJECT_ACTION_QUIPS[quipIndexRef.current % PROJECT_ACTION_QUIPS.length];
    quipIndexRef.current += 1;
    spawnParticles(6, ['✦', '★', '•'], ['#fbbf24', '#fde68a', '#fb923c']);
    triggerTemporaryMood('happy', quip, 2600);
  };

  // Head-petting detector on pointer sweep across KODA
  const handleHeadPet = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mood === 'drag' || mood === 'supernova') return;
    if (petLastXRef.current !== null) {
      const delta = e.clientX - petLastXRef.current;
      if (Math.abs(delta) > 7) {
        const dir = delta > 0 ? 1 : -1;
        if (petDirRef.current !== 0 && dir !== petDirRef.current) {
          petFlipsRef.current += 1;
          if (petFlipsRef.current >= 4) {
            petFlipsRef.current = 0;
            setInteractions((n) => n + 1);
            spawnParticles(7, ['✦', '★', '✨'], ['#fde047', '#fbbf24', '#c084fc']);
            triggerTemporaryMood('purr', 'Solar purr ✨ 0 data leaks on Rentillect & 100% honest RAG!', 2500);
          }
        }
        petDirRef.current = dir;
        if (petResetTimerRef.current) window.clearTimeout(petResetTimerRef.current);
        petResetTimerRef.current = window.setTimeout(() => {
          petFlipsRef.current = 0;
          petDirRef.current = 0;
        }, 650);
      }
    }
    petLastXRef.current = e.clientX;
  };

  const handleWave = () => {
    setInteractions((n) => n + 1);
    setHopTrigger((h) => h + 1);
    const greeting = WAVE_GREETINGS[waveIndexRef.current % WAVE_GREETINGS.length];
    waveIndexRef.current += 1;
    spawnParticles(6, ['👋', '✦', '★'], ['#fbbf24', '#fde047', '#fb923c']);
    triggerTemporaryMood('happy', greeting, 2700);
  };

  const handleThink = () => {
    setInteractions((n) => n + 1);
    const thought = THINK_ACTIONS[thinkIndexRef.current % THINK_ACTIONS.length];
    thinkIndexRef.current += 1;
    spawnParticles(5, ['λ', '0', '1', '∑'], ['#c084fc', '#a855f7', '#fbbf24']);
    triggerTemporaryMood('think', thought, 2700);
  };

  const isSupernova = mood === 'supernova';
  const isThinking = mood === 'think';
  const isSleepy = mood === 'sleepy';
  const isDragging = mood === 'drag';
  const isDizzy = mood === 'dizzy';
  const isPurr = mood === 'purr';
  const shouldAnimate = !prefersReducedMotion && isInView;

  const primaryGlow = isSupernova
    ? '#c084fc'
    : isThinking
      ? '#a855f7'
      : '#fbbf24';

  return (
    <div ref={stageRef} className="relative w-full" style={{ perspective: 1100 }}>
      <motion.div
        style={!shouldAnimate ? undefined : { rotateX: cardRotateX, rotateY: cardRotateY }}
        className="relative overflow-hidden rounded-3xl border border-[var(--koda-gold-border)] bg-[var(--bg-surface)] p-4 sm:p-6 shadow-[var(--shadow-card)] transition-colors duration-300"
      >
        {/* Contrasting Solar Amber-Gold & Royal Violet Ambient Glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isSupernova ? 'opacity-100' : isThinking ? 'opacity-85' : 'opacity-75'
          }`}
          style={{
            background: isSupernova
              ? 'radial-gradient(circle at 50% 48%, rgba(192, 132, 252, 0.28), rgba(245, 158, 11, 0.22) 42%, transparent 74%)'
              : isThinking
                ? 'radial-gradient(circle at 50% 48%, rgba(168, 85, 247, 0.22), rgba(245, 158, 11, 0.12) 45%, transparent 72%)'
                : 'radial-gradient(circle at 50% 48%, rgba(245, 158, 11, 0.2), rgba(234, 88, 12, 0.08) 46%, transparent 72%)',
          }}
        />

        {/* Top Header Bar — Distinct Solar Amber Identity */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-65"
                style={{ backgroundColor: primaryGlow }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ backgroundColor: primaryGlow }}
              />
            </span>
            <span className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--koda-gold)]">KODA</strong> · Solar AI Companion
            </span>
          </div>
          <span className="font-mono-label text-[11px] rounded-full border border-[var(--koda-gold-border)] bg-[var(--koda-gold-soft)] px-2.5 py-0.5 text-[var(--koda-gold)] whitespace-nowrap shrink-0">
            {isSupernova
              ? '⚡ Overclocked'
              : isSleepy
                ? '💤 Snoozing'
                : interactions > 0
                  ? `${interactions}× Energy`
                  : 'Drag · Pet · Boop'}
          </span>
        </div>

        {/* Interactive Stage */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[282px] sm:min-h-[300px] select-none overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-stage)]/80 px-4 py-5">
          {/* Warm architectural micro-grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage: 'radial-gradient(var(--koda-gold-strong) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Floating Parallax Orbital Badges (opaque surface — zero backdrop-blur GPU overhead) */}
          {ORBIT_BADGES.map((badge) => (
            <motion.span
              key={badge.label}
              aria-hidden="true"
              style={
                !shouldAnimate
                  ? { left: badge.x, top: badge.y }
                  : {
                      left: badge.x,
                      top: badge.y,
                      x: bubbleShiftX,
                      y: bubbleShiftY,
                    }
              }
              animate={
                !shouldAnimate
                  ? undefined
                  : {
                      translateY: [0, -7, 0],
                      opacity: isSupernova ? [0.85, 1, 0.85] : [0.55, 0.9, 0.55],
                    }
              }
              transition={{
                duration: 3.4 + badge.depth,
                delay: badge.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute rounded-full border border-[var(--koda-gold-border)] bg-[var(--bg-surface)]/95 px-2.5 py-0.5 font-mono-label text-[10px] font-medium text-[var(--text-secondary)] shadow-sm"
            >
              {badge.label}
            </motion.span>
          ))}

          {/* Dynamic Speech Bubble */}
          <div className="relative z-20 mb-2 min-h-[32px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={speech}
                initial={{ opacity: 0, y: 6, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.94 }}
                transition={{ duration: 0.2 }}
                className={`rounded-full border px-3.5 py-1 text-xs font-medium shadow-sm text-center ${
                  isSupernova || isThinking
                    ? 'border-[var(--koda-violet-border)] bg-[var(--koda-violet-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--koda-gold-border)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                }`}
              >
                {speech}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Draggable + Clickable + Pettable KODA Companion */}
          <div className="relative flex items-center justify-center py-1">
            {/* Supernova / Overclock Twin Shockwave Rings */}
            <AnimatePresence>
              {isSupernova && (
                <>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.55, opacity: 0.95 }}
                    animate={{ scale: 2.25, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, repeat: 2, ease: 'easeOut' }}
                    className="pointer-events-none absolute h-36 w-36 rounded-full border-2 border-amber-400"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.55, opacity: 0.9 }}
                    animate={{ scale: 2.0, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, delay: 0.22, repeat: 2, ease: 'easeOut' }}
                    className="pointer-events-none absolute h-36 w-36 rounded-full border-2 border-purple-400"
                  />
                </>
              )}
            </AnimatePresence>

            {/* Sleepy Floating zZz */}
            <AnimatePresence>
              {isSleepy && (
                <div aria-hidden="true" className="pointer-events-none absolute -top-2 right-2 z-30">
                  {['z', 'Z', 'z'].map((ch, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, y: 12, x: 0, scale: 0.7 }}
                      animate={{ opacity: [0, 0.95, 0], y: -26, x: 14 + idx * 6, scale: 1.1 }}
                      transition={{ duration: 2.2, delay: idx * 0.65, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute font-mono-label text-xs font-bold text-amber-400"
                    >
                      {ch}
                    </motion.span>
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* Burst Particles */}
            {particles.map((p) => (
              <motion.span
                key={p.id}
                aria-hidden="true"
                initial={{ x: 0, y: 0, scale: 0.45, opacity: 1 }}
                animate={{ x: p.dx, y: p.dy, scale: 1.25, opacity: 0 }}
                transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: p.color }}
                className="pointer-events-none absolute z-30 font-mono-label text-sm font-bold"
              >
                {p.char}
              </motion.span>
            ))}

            {/* Elastic Drag-and-Snap Wrapper */}
            <motion.div
              drag={!prefersReducedMotion}
              dragSnapToOrigin
              dragElastic={0.35}
              dragTransition={{ bounceStiffness: 340, bounceDamping: 16 }}
              onDragStart={() => {
                wasDraggingRef.current = true;
                if (moodTimeoutRef.current) window.clearTimeout(moodTimeoutRef.current);
                setMood('drag');
                setSpeech('Whoa—elastic tether! Let me go to snap back 🌀');
              }}
              onDragEnd={(_, info) => {
                const speed = Math.hypot(info.velocity.x, info.velocity.y);
                setInteractions((n) => n + 1);
                if (speed > 260) {
                  spawnParticles(7, ['🌀', '✦', '★'], ['#fbbf24', '#c084fc', '#fb923c']);
                  triggerTemporaryMood('dizzy', 'Wheeee! Okay, recalibrating my gyroscopes 😵‍💫', 2200);
                } else {
                  spawnParticles(5, ['✦', '•'], ['#fbbf24', '#fde68a']);
                  triggerTemporaryMood('happy', 'Boing! Back in orbit ✨', 1600);
                }
              }}
              onPointerMove={handleHeadPet}
              style={prefersReducedMotion ? undefined : { x: bodyShiftX, y: bodyShiftY }}
              className="relative z-20 touch-none"
            >
              <motion.button
                type="button"
                data-cursor="interactive"
                aria-label="Interact with KODA, Ahsan's solar gold AI companion. Click to boop, drag to bounce, pet head, or triple-click for Supernova mode."
                onClick={handleMascotClick}
                onMouseEnter={() => {
                  if (mood === 'idle' || mood === 'sleepy') {
                    setMood('hover');
                    setSpeech('Hey! Boop, pet, or drag me around ✨');
                  }
                }}
                onMouseLeave={() => {
                  petLastXRef.current = null;
                  if (mood === 'hover') {
                    setMood('idle');
                  }
                }}
                animate={
                  !shouldAnimate
                    ? undefined
                    : {
                        y: isSleepy
                          ? [0, 3, 0]
                          : hopTrigger > 0
                            ? [0, -24, 5, 0]
                            : [0, -7, 0],
                        scaleX: isDragging ? 0.94 : hopTrigger > 0 ? [1, 0.88, 1.13, 1] : 1,
                        scaleY: isDragging ? 1.08 : hopTrigger > 0 ? [1, 1.14, 0.87, 1] : 1,
                        rotate: spinAngle,
                      }
                }
                transition={
                  hopTrigger > 0
                    ? {
                        y: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
                        scaleX: { duration: 0.54 },
                        scaleY: { duration: 0.54 },
                        rotate: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
                      }
                    : {
                        y: { duration: isSleepy ? 4.4 : 3.2, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                whileTap={{ scale: 0.91 }}
                className="relative focus-visible:outline-none rounded-full p-1 cursor-grab active:cursor-grabbing"
              >
                <motion.svg
                  viewBox="0 0 260 225"
                  className="h-44 w-52 sm:h-48 sm:w-56 will-change-transform"
                  style={!shouldAnimate ? undefined : { rotate: headRotate }}
                  role="img"
                  aria-hidden="true"
                >
                  <defs>
                    {/* Brushed Solar Amber-Gold Sculptural Shell */}
                    <linearGradient id="koda-gold-shell" x1="15%" y1="0%" x2="88%" y2="100%">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="28%" stopColor="#fbbf24" />
                      <stop offset="68%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#b45309" />
                    </linearGradient>

                    {/* Inner Metallic Chassis Bevel */}
                    <linearGradient id="koda-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fef9c3" />
                      <stop offset="50%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#c084fc" />
                    </linearGradient>

                    {/* Smoked Obsidian-Plum Glass Visor */}
                    <linearGradient id="koda-visor" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1b1426" />
                      <stop offset="55%" stopColor="#120e1b" />
                      <stop offset="100%" stopColor="#1f162d" />
                    </linearGradient>

                    {/* Warm Levitation Thruster Glow */}
                    <radialGradient id="koda-thruster" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor={isSupernova ? '#c084fc' : '#fde047'} stopOpacity="0.9" />
                      <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                    </radialGradient>

                    {/* Soft Pre-Baked Ambient Aura behind Shell (replaces costly CSS drop-shadow + feGaussianBlur) */}
                    <radialGradient id="koda-aura" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor={isSupernova ? '#c084fc' : '#f59e0b'} stopOpacity="0.34" />
                      <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Zero-cost radial glow behind KODA */}
                  <circle cx="130" cy="112" r="92" fill="url(#koda-aura)" />

                  {/* Dynamic Levitation Ground Shadow (GPU scaleX instead of CPU SVG rx attribute) */}
                  <motion.ellipse
                    cx="130"
                    cy="208"
                    rx="56"
                    ry="9"
                    fill="url(#koda-thruster)"
                    style={{ originX: '130px', originY: '208px' }}
                    animate={
                      !shouldAnimate
                        ? undefined
                        : {
                            scaleX: isSleepy ? [1, 1.07, 1] : [1, 0.8, 1],
                            opacity: [0.5, 0.85, 0.5],
                          }
                    }
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Back 3D Orbital Gyroscope Ring */}
                  <motion.g
                    style={{ originX: '130px', originY: '115px' }}
                    animate={
                      !shouldAnimate
                        ? undefined
                        : { rotate: isSupernova ? 360 : [0, 8, 0, -8, 0] }
                    }
                    transition={
                      isSupernova
                        ? { duration: 1.4, repeat: Infinity, ease: 'linear' }
                        : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
                    }
                  >
                    <ellipse
                      cx="130"
                      cy="115"
                      rx="106"
                      ry="34"
                      transform="rotate(-14 130 115)"
                      fill="none"
                      stroke={isSupernova ? '#c084fc' : '#fbbf24'}
                      strokeOpacity={isSupernova ? '0.68' : '0.32'}
                      strokeWidth="2"
                      strokeDasharray="10 7"
                    />
                    {/* Orbiting Gold Satellite Spark */}
                    <circle
                      cx="228"
                      cy="90"
                      r="4.2"
                      fill={isSupernova ? '#e879f9' : '#fde047'}
                    />
                    <circle
                      cx="32"
                      cy="140"
                      r="3"
                      fill="#c084fc"
                      opacity="0.85"
                    />
                  </motion.g>

                  {/* Hovering Plasma Crown Halo (Distinct from stick antenna) */}
                  <motion.g
                    animate={
                      !shouldAnimate
                        ? undefined
                        : { y: [0, -4, 0], opacity: isSleepy ? 0.35 : [0.82, 1, 0.82] }
                    }
                    transition={{ duration: isSupernova ? 0.7 : 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ellipse
                      cx="130"
                      cy="26"
                      rx="28"
                      ry="7"
                      fill="none"
                      stroke={isSupernova ? '#c084fc' : '#fde047'}
                      strokeWidth="3.2"
                    />
                    <circle
                      cx="130"
                      cy="26"
                      r="4.5"
                      fill={isSupernova ? '#e879f9' : '#fef08a'}
                    />
                  </motion.g>

                  {/* Subtle Levitation Thruster Cone Underneath Shell */}
                  <motion.path
                    d="M 106 172 L 154 172 L 144 188 L 116 188 Z"
                    fill="url(#koda-thruster)"
                    animate={!shouldAnimate ? undefined : { opacity: [0.45, 0.9, 0.45] }}
                    transition={{ duration: isSupernova ? 0.4 : 1.8, repeat: Infinity }}
                  />

                  {/* Sculptural Ear-Crests / Acoustic Wings */}
                  <path
                    d="M 48 92 C 32 94, 28 124, 48 134 Z"
                    fill="url(#koda-gold-shell)"
                    stroke="#fef9c3"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 212 92 C 228 94, 232 124, 212 134 Z"
                    fill="url(#koda-gold-shell)"
                    stroke="#fef9c3"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                  />

                  {/* Main Sculptural Solar-Gold Rounded Pod Chassis */}
                  <rect
                    x="50"
                    y="44"
                    width="160"
                    height="130"
                    rx="58"
                    fill="url(#koda-gold-shell)"
                    stroke="url(#koda-gold-rim)"
                    strokeWidth="2.8"
                  />

                  {/* Metallic Top Specular Reflection */}
                  <path
                    d="M 86 54 C 110 47, 150 47, 174 54"
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity="0.52"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />

                  {/* Deep Smoked-Glass Curved Face Visor */}
                  <rect
                    x="66"
                    y="66"
                    width="128"
                    height="84"
                    rx="36"
                    fill="url(#koda-visor)"
                    stroke={isSupernova || isThinking ? '#c084fc' : '#fde047'}
                    strokeOpacity={isSupernova ? '0.95' : '0.65'}
                    strokeWidth="2.2"
                  />

                  {/* Diagonal Glass Glare Streak */}
                  <path
                    d="M 82 77 C 102 71, 130 71, 148 75"
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity="0.16"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />

                  {/* Cursor-Tracking Expressive Face Layer */}
                  <motion.g style={prefersReducedMotion ? undefined : { x: eyeOffsetX, y: eyeOffsetY }}>
                    {/* Warm Glowing Cheeks on delight/hover/purr */}
                    {(mood === 'hover' || mood === 'happy' || isPurr || mood === 'spark' || isSupernova) && (
                      <>
                        <ellipse cx="88" cy="126" rx="11" ry="5.5" fill="#fb923c" opacity="0.4" />
                        <ellipse cx="172" cy="126" rx="11" ry="5.5" fill="#fb923c" opacity="0.4" />
                      </>
                    )}

                    {/* EYES BY STATE */}
                    {isSleepy ? (
                      /* Peaceful Closed Curved Nap Eyes */
                      <g
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                        opacity="0.78"
                      >
                        <path d="M 90 107 Q 103 116 116 107" />
                        <path d="M 144 107 Q 157 116 170 107" />
                      </g>
                    ) : isDizzy ? (
                      /* Playful Spiral/Swirl Eyes after fast flick */
                      <g
                        fill="none"
                        stroke="#fde047"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      >
                        <circle cx="103" cy="105" r="10" strokeDasharray="16 6" />
                        <circle cx="103" cy="105" r="4" />
                        <circle cx="157" cy="105" r="10" strokeDasharray="16 6" />
                        <circle cx="157" cy="105" r="4" />
                      </g>
                    ) : isDragging ? (
                      /* Wide Surprised O_O Eyes while dragged */
                      <g>
                        <circle cx="103" cy="104" r="13" fill="#fef08a" />
                        <circle cx="103" cy="104" r="5" fill="#1b1426" />
                        <circle cx="107" cy="100" r="2.6" fill="#ffffff" />
                        <circle cx="157" cy="104" r="13" fill="#fef08a" />
                        <circle cx="157" cy="104" r="5" fill="#1b1426" />
                        <circle cx="161" cy="100" r="2.6" fill="#ffffff" />
                      </g>
                    ) : mood === 'happy' || isPurr ? (
                      /* Joyful Crescent ^ ^ Eyes */
                      <g
                        fill="none"
                        stroke={isPurr ? '#fde047' : '#fef08a'}
                        strokeWidth="5.2"
                        strokeLinecap="round"
                      >
                        <path d="M 90 108 Q 103 91 116 108" />
                        <path d="M 144 108 Q 157 91 170 108" />
                      </g>
                    ) : mood === 'spark' || isSupernova ? (
                      /* 4-Point Prismatic Star Eyes */
                      <g fill={isSupernova ? '#e879f9' : '#fde047'}>
                        <path d="M 103 88 L 107.5 100.5 L 120 105 L 107.5 109.5 L 103 122 L 98.5 109.5 L 86 105 L 98.5 100.5 Z" />
                        <path d="M 157 88 L 161.5 100.5 L 174 105 L 161.5 109.5 L 157 122 L 152.5 109.5 L 140 105 L 152.5 100.5 Z" />
                      </g>
                    ) : isThinking ? (
                      /* Curious Asymmetric Violet/Gold Computing Eyes */
                      <g>
                        <rect x="92" y="97" width="22" height="16" rx="8" fill="#c084fc" />
                        <circle cx="107" cy="102" r="3.2" fill="#ffffff" />
                        <rect x="146" y="92" width="22" height="25" rx="10" fill="#fde047" />
                        <circle cx="161" cy="99" r="3.8" fill="#ffffff" />
                      </g>
                    ) : isBlinking ? (
                      /* Crisp Blink Lines */
                      <g
                        stroke="#fef08a"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      >
                        <line x1="91" y1="105" x2="115" y2="105" />
                        <line x1="145" y1="105" x2="169" y2="105" />
                      </g>
                    ) : (
                      /* Living Warm Ivory-Gold Eyes with Proximity Dilation */
                      <g>
                        <rect
                          x="92"
                          y={isNear || mood === 'hover' ? '90' : '93'}
                          width="22"
                          height={isNear || mood === 'hover' ? '28' : '24'}
                          rx="11"
                          fill="#fef08a"
                        />
                        <circle cx="107" cy="99" r="4" fill="#ffffff" opacity="0.96" />
                        <circle cx="99" cy="110" r="1.8" fill="#ffffff" opacity="0.6" />

                        <rect
                          x="146"
                          y={isNear || mood === 'hover' ? '90' : '93'}
                          width="22"
                          height={isNear || mood === 'hover' ? '28' : '24'}
                          rx="11"
                          fill="#fef08a"
                        />
                        <circle cx="161" cy="99" r="4" fill="#ffffff" opacity="0.96" />
                        <circle cx="153" cy="110" r="1.8" fill="#ffffff" opacity="0.6" />
                      </g>
                    )}

                    {/* EXPRESSIVE MOUTH */}
                    {isThinking ? (
                      <g fill="#c084fc">
                        {[121, 130, 139].map((cx, i) => (
                          <motion.circle
                            key={cx}
                            cx={cx}
                            cy="132"
                            r="2.8"
                            animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                            transition={{ duration: 0.85, repeat: Infinity, delay: i * 0.18 }}
                          />
                        ))}
                      </g>
                    ) : isDragging || isDizzy ? (
                      <circle cx="130" cy="131" r="4.5" fill="none" stroke="#fde047" strokeWidth="3" />
                    ) : isSleepy ? (
                      <line
                        x1="124"
                        y1="131"
                        x2="136"
                        y2="131"
                        stroke="#fbbf24"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                    ) : mood === 'happy' || isPurr || mood === 'spark' || isSupernova ? (
                      <path
                        d="M 116 126 Q 130 140 144 126"
                        fill="none"
                        stroke={isSupernova ? '#e879f9' : '#fde047'}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    ) : (
                      <path
                        d="M 120 128 Q 130 135 140 128"
                        fill="none"
                        stroke="#fef08a"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        opacity="0.9"
                      />
                    )}
                  </motion.g>

                  {/* Left Articulated Floating Golden Hand/Mitten */}
                  <motion.g
                    style={
                      !shouldAnimate
                        ? undefined
                        : { x: handOffsetX, y: handOffsetY, originX: '34px', originY: '148px' }
                    }
                    animate={
                      !shouldAnimate
                        ? undefined
                        : mood === 'happy' || isSupernova
                          ? { y: [-18, -28, -16], rotate: [-14, -34, -10, -28, 0] }
                          : isDragging
                            ? { y: -14, rotate: -25 }
                            : isSleepy
                              ? { y: 6, rotate: 4 }
                              : { y: [0, -4, 0], rotate: [0, -5, 0] }
                    }
                    transition={{
                      duration: mood === 'happy' || isSupernova ? 0.65 : 2.8,
                      repeat: mood === 'happy' || isSupernova ? 2 : Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <rect
                      x="20"
                      y="136"
                      width="24"
                      height="24"
                      rx="12"
                      fill="url(#koda-gold-shell)"
                      stroke="#fef9c3"
                      strokeWidth="2"
                    />
                    <circle cx="28" cy="144" r="2.8" fill="#ffffff" opacity="0.55" />
                  </motion.g>

                  {/* Right Articulated Floating Golden Hand/Mitten */}
                  <motion.g
                    style={
                      !shouldAnimate
                        ? undefined
                        : { x: handOffsetX, y: handOffsetY, originX: '226px', originY: '148px' }
                    }
                    animate={
                      !shouldAnimate
                        ? undefined
                        : isThinking
                          ? { x: -46, y: 10, rotate: 18 }
                          : isSupernova
                            ? { y: [-18, -28, -16], rotate: [14, 34, 10, 28, 0] }
                            : isDragging
                              ? { y: -14, rotate: 25 }
                              : isSleepy
                                ? { y: 6, rotate: -4 }
                                : { y: [0, -4, 0], rotate: [0, 5, 0] }
                    }
                    transition={{
                      duration: isThinking ? 0.45 : isSupernova ? 0.65 : 2.8,
                      repeat: isThinking || isDragging || isSleepy ? 0 : isSupernova ? 2 : Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <rect
                      x="216"
                      y="136"
                      width="24"
                      height="24"
                      rx="12"
                      fill="url(#koda-gold-shell)"
                      stroke="#fef9c3"
                      strokeWidth="2"
                    />
                    <circle cx="224" cy="144" r="2.8" fill="#ffffff" opacity="0.55" />
                  </motion.g>

                  {/* Bottom Core Energy Strip */}
                  <rect
                    x="112"
                    y="159"
                    width="36"
                    height="4.5"
                    rx="2.25"
                    fill={isSupernova ? '#c084fc' : '#fef08a'}
                    opacity="0.85"
                  />
                </motion.svg>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Interactive Mood & Trick Control Bar — Gold & Violet Palette */}
        <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-stage)] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleWave}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--koda-gold-strong)] hover:text-[var(--koda-gold)] transition-colors cursor-pointer"
            >
              <Hand className="h-3.5 w-3.5 text-[var(--koda-gold-strong)]" />
              Wave
            </button>
            <button
              type="button"
              onClick={handleThink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--koda-violet)] hover:text-[var(--koda-violet)] transition-colors cursor-pointer"
            >
              <Brain className="h-3.5 w-3.5 text-[var(--koda-violet)]" />
              Think
            </button>
            <button
              type="button"
              onClick={triggerSupernova}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--koda-gold-border)] bg-[var(--koda-gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--koda-gold)] hover:bg-[var(--koda-gold-strong)] hover:text-white transition-colors cursor-pointer"
            >
              <Zap className="h-3.5 w-3.5" />
              Supernova
            </button>
          </div>

          <span className="inline-flex items-center gap-1 font-mono-label text-[11px] text-[var(--text-muted)]">
            <Sparkles className="h-3 w-3 text-[var(--koda-gold-strong)]" />
            Drag · Pet · 3× click
          </span>
        </div>
      </motion.div>
    </div>
  );
}
