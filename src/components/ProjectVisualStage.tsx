import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectVisualStageProps {
  projects: ProjectItem[];
  activeIndex: number;
  onSelectProject: (index: number) => void;
}

function RentillectDiagram() {
  const cities = [
    { name: 'ISB', x: 185, y: 72 },
    { name: 'RWP', x: 225, y: 92 },
    { name: 'LHR', x: 255, y: 128 },
    { name: 'KHI', x: 155, y: 205 },
    { name: 'PEW', x: 145, y: 66 },
    { name: 'QTA', x: 112, y: 148 },
  ];

  return (
    <svg viewBox="0 0 340 250" className="w-full h-auto" role="img" aria-label="Rentillect bilingual AI search and 6-region verification flow">
      {/* Bilingual Input Pills */}
      <rect x="14" y="34" width="84" height="28" rx="14" fill="var(--bg-surface)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
      <text x="56" y="52" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-mono)">
        English
      </text>

      <rect x="14" y="76" width="84" height="28" rx="14" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="56" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-mono)">
        Roman Urdu
      </text>

      {/* Connecting beams to AI hub */}
      <motion.path
        d="M 98 48 C 122 48, 122 118, 154 118"
        fill="none"
        stroke="var(--accent-cyan)"
        strokeWidth="1.8"
        strokeDasharray="4 4"
        animate={{ strokeDashoffset: [0, -16] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      />
      <motion.path
        d="M 98 90 C 122 90, 122 118, 154 118"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeDasharray="4 4"
        animate={{ strokeDashoffset: [0, -16] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      />

      {/* Regional Network Hub */}
      {cities.map((c, idx) => (
        <g key={c.name}>
          <line x1="176" y1="124" x2={c.x} y2={c.y} stroke="var(--border-strong)" strokeWidth="1.2" />
          <motion.circle
            cx={c.x}
            cy={c.y}
            r="12"
            fill="var(--accent-soft)"
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 2.2, delay: idx * 0.25, repeat: Infinity }}
          />
          <circle cx={c.x} cy={c.y} r="7" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={c.x} y={c.y + 18} textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">
            {c.name}
          </text>
        </g>
      ))}

      {/* RLS Shield Badge */}
      <rect x="218" y="182" width="108" height="44" rx="12" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="272" y="201" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
        RLS LOCKED
      </text>
      <text x="272" y="216" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-sans)">
        0 Cross-User Leaks
      </text>
    </svg>
  );
}

function DataGenieDiagram() {
  const steps = [
    { label: 'Plain Question', sub: 'Natural English', y: 34, color: 'var(--accent-cyan)' },
    { label: 'Write Read-Only SQL', sub: 'Schema-aware', y: 92, color: 'var(--accent)' },
    { label: 'Auto-Check (up to 3×)', sub: 'Self-fixes errors', y: 150, color: 'var(--accent)' },
    { label: 'Verified Chart & Math', sub: '212 tests passing', y: 208, color: 'var(--accent)' },
  ];

  return (
    <svg viewBox="0 0 340 250" className="w-full h-auto" role="img" aria-label="DataGenie 4-step self-correcting SQL loop">
      {/* Vertical backbone */}
      <line x1="64" y1="44" x2="64" y2="210" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="4 4" />

      {/* Retry loop arc */}
      <motion.path
        d="M 276 150 C 314 150, 314 92, 276 92"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="5 4"
        animate={{ strokeDashoffset: [0, -18] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
      />
      <text x="302" y="124" textAnchor="middle" fill="var(--accent)" fontSize="9" fontWeight="600" fontFamily="var(--font-mono)">
        3×
      </text>

      {steps.map((step, i) => (
        <g key={step.label}>
          <motion.circle
            cx="64"
            cy={step.y}
            r="10"
            fill="var(--bg-surface)"
            stroke={step.color}
            strokeWidth="2"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.2, delay: i * 0.4, repeat: Infinity }}
          />
          <circle cx="64" cy={step.y} r="3.5" fill={step.color} />

          <rect
            x="90"
            y={step.y - 20}
            width="186"
            height="40"
            rx="12"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <text x="104" y={step.y - 3} fill="var(--text-primary)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
            {step.label}
          </text>
          <text x="104" y={step.y + 12} fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
            {step.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SkyCastDiagram() {
  return (
    <svg viewBox="0 0 340 250" className="w-full h-auto" role="img" aria-label="SkyCast 5-model forecast arena converging on champion curve">
      {/* Subtle horizontal grid */}
      {[60, 100, 140, 180].map((y) => (
        <line key={y} x1="24" y1={y} x2="316" y2={y} stroke="var(--border)" strokeWidth="1" />
      ))}

      {/* Competing baseline model curves */}
      <path
        d="M 28 158 Q 95 120, 165 138 T 312 104"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.3"
        opacity="0.35"
      />
      <path
        d="M 28 168 Q 105 148, 175 112 T 312 122"
        fill="none"
        stroke="var(--accent-cyan)"
        strokeWidth="1.5"
        opacity="0.55"
        strokeDasharray="4 4"
      />

      {/* Champion emerald curve */}
      <motion.path
        d="M 28 162 C 88 134, 134 94, 192 108 C 244 120, 274 74, 312 82"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />

      {/* Live pulse dot on champion curve (GPU scale instead of SVG r attribute repaint) */}
      <motion.circle
        cx="312"
        cy="82"
        r="6"
        fill="var(--accent)"
        style={{ originX: '312px', originY: '82px' }}
        animate={{ scale: [0.85, 1.4, 0.85], opacity: [1, 0.55, 1] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />

      {/* Header Pill */}
      <rect x="24" y="18" width="166" height="26" rx="13" fill="var(--bg-surface)" stroke="var(--accent-border)" />
      <text x="107" y="35" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
        LAHORE 24H · 5 MODELS
      </text>

      {/* Bottom 4 AI Helper Pills */}
      {['Weather', 'AQI', 'Health', 'Commute'].map((agent, idx) => (
        <g key={agent} transform={`translate(${24 + idx * 74}, 202)`}>
          <rect width="66" height="28" rx="9" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="33" y="18" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">
            {agent}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MeasuredRagDiagram() {
  return (
    <svg viewBox="0 0 340 250" className="w-full h-auto" role="img" aria-label="Measured RAG hybrid BM25 and semantic retrieval converging into verified answer">
      {/* Left inputs */}
      <rect x="18" y="42" width="106" height="44" rx="12" fill="var(--bg-surface)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
      <text x="71" y="61" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        Keyword (BM25)
      </text>
      <text x="71" y="76" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">
        Exact terms
      </text>

      <rect x="18" y="148" width="106" height="44" rx="12" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="71" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        Vector Search
      </text>
      <text x="71" y="182" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">
        Meaning match
      </text>

      {/* Converging animated beams */}
      <motion.path
        d="M 124 64 C 158 64, 158 118, 192 118"
        fill="none"
        stroke="var(--accent-cyan)"
        strokeWidth="2"
        strokeDasharray="5 4"
        animate={{ strokeDashoffset: [0, -18] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
      <motion.path
        d="M 124 170 C 158 170, 158 118, 192 118"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="5 4"
        animate={{ strokeDashoffset: [0, -18] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />

      {/* Hybrid + Ragas Gate */}
      <rect x="192" y="84" width="130" height="68" rx="16" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="2" />
      <text x="257" y="108" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
        98.2% MRR@5
      </text>
      <text x="257" y="125" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-sans)">
        Gemini API + Ragas
      </text>
      <text x="257" y="140" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">
        Cite or Refuse cleanly
      </text>

      {/* Bottom Metric Strip */}
      <rect x="18" y="210" width="304" height="26" rx="8" fill="var(--bg-surface)" stroke="var(--border)" />
      <text x="170" y="227" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">
        50-Q Suite · 4.2s vs 7.6s · ~2× Faster
      </text>
    </svg>
  );
}

function KubeHealDiagram() {
  const nodes = [
    { label: 'Crash Alert', x: 54, y: 66, stroke: '#F59E0B' },
    { label: 'Read-Only Scan', x: 170, y: 66, stroke: 'var(--accent-cyan)' },
    { label: '3 Safety Locks', x: 286, y: 66, stroke: 'var(--accent)' },
    { label: 'GitHub PR', x: 112, y: 184, stroke: 'var(--accent)' },
    { label: 'Human Approves', x: 232, y: 184, stroke: 'var(--accent)' },
  ];

  return (
    <svg viewBox="0 0 340 250" className="w-full h-auto" role="img" aria-label="KubeHeal safe Kubernetes recovery pipeline with 3 safety locks and human-approved GitHub PR">
      {/* Animated path through stages */}
      <motion.path
        d="M 54 66 L 286 66 C 316 66, 316 126, 260 126 L 84 126 C 38 126, 38 184, 112 184 L 232 184"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="6 5"
        animate={{ strokeDashoffset: [0, -22] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
      />

      {nodes.map((node, i) => (
        <g key={node.label}>
          <motion.circle
            cx={node.x}
            cy={node.y}
            r="16"
            fill="var(--bg-surface)"
            stroke={node.stroke}
            strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, delay: i * 0.3, repeat: Infinity }}
          />
          <circle cx={node.x} cy={node.y} r="4.5" fill={node.stroke} />
          <text
            x={node.x}
            y={node.y + 32}
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            {node.label}
          </text>
        </g>
      ))}

      <rect x="64" y="114" width="212" height="24" rx="12" fill="var(--bg-surface)" stroke="var(--accent-border)" />
      <text x="170" y="130" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)">
        ZERO DIRECT LIVE CLUSTER EDITS
      </text>
    </svg>
  );
}

export function ProjectVisualStage({
  projects,
  activeIndex,
  onSelectProject,
}: ProjectVisualStageProps) {
  const activeProject = projects[activeIndex] ?? projects[0];

  const renderDiagram = () => {
    switch (activeProject.id) {
      case 'rentillect':
        return <RentillectDiagram />;
      case 'datagenie':
        return <DataGenieDiagram />;
      case 'skycast':
        return <SkyCastDiagram />;
      case 'measured-rag':
        return <MeasuredRagDiagram />;
      case 'kubeheal':
        return <KubeHealDiagram />;
    }
  };

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg-stage)] p-6 shadow-[var(--shadow-card)]">
      {/* Stage Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pb-4 border-b border-[var(--border)]">
        <span className="font-mono-label text-xs uppercase tracking-wider text-[var(--accent)] whitespace-nowrap shrink-0">
          Architecture · {activeProject.indexLabel} / 0{projects.length}
        </span>
        <span className="font-mono-label text-xs font-medium text-[var(--text-secondary)]">
          {activeProject.roleTag}
        </span>
      </div>

      {/* Animated SVG Stage */}
      <div className="my-5 min-h-[245px] flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-canvas)]/60 p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="w-full"
          >
            {renderDiagram()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Active Project Summary */}
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          {activeProject.title}
        </h3>
        <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">{activeProject.subtitle}</p>
      </div>

      {/* Clickable 5-Dot Project Rail */}
      <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2" role="tablist" aria-label="Jump to project">
          {projects.map((proj, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Jump to ${proj.title}`}
                onClick={() => onSelectProject(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  isCurrent
                    ? 'w-8 bg-[var(--accent)]'
                    : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                }`}
              />
            );
          })}
        </div>
        <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
          Scroll or click dots
        </span>
      </div>
    </div>
  );
}
