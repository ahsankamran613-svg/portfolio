import { Maximize2, ShieldCheck, Terminal, Sparkles } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectPreviewProps {
  project: ProjectItem;
  onExpand?: () => void;
  expanded?: boolean;
}

function MeasuredRagMockUI({ expanded = false }: { expanded?: boolean }) {
  const modes = [
    { name: 'Hybrid (RRF · BM25 + Dense)', hit: 98.2, label: '98.2% MRR@5 · 4.2s', best: true },
    { name: 'Hybrid + Cohere Rerank', hit: 97.6, label: '97.6% MRR@5 · 7.6s', best: false },
    { name: 'Dense Vector Only', hit: 92.7, label: 'ChromaDB semantic', best: false },
    { name: 'BM25 Keyword Only', hit: 76, label: 'Exact term match', best: false },
  ];

  return (
    <div
      className={`h-full w-full flex flex-col justify-between bg-[#0B1218] text-slate-100 p-4 sm:p-5 ${
        expanded ? '' : 'pb-12 sm:pb-12'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="font-mono-label text-[11px] font-semibold text-emerald-300">
            Measured RAG (EvalRag) · 50-Q Benchmark
          </span>
        </div>
        <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 font-mono-label text-[10px] text-emerald-300 shrink-0">
          Gemini + Ragas
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-3">
        <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/30 p-3 min-w-0">
          <p className="font-mono-label text-[10px] text-emerald-300">HYBRID MRR@5</p>
          <p className="text-2xl font-bold text-white mt-0.5">98.2%</p>
          <p className="text-[11px] text-slate-300">100% Hit@5 · Beat rerank</p>
        </div>
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 min-w-0">
          <p className="font-mono-label text-[10px] text-sky-400">SPEED ADVANTAGE</p>
          <p className="text-2xl font-bold text-white mt-0.5">4.2s</p>
          <p className="text-[11px] text-slate-300">vs. 7.6s rerank (~2× faster)</p>
        </div>
      </div>

      <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-2">
        <p className="font-mono-label text-[10px] text-slate-400">4-MODE RETRIEVAL BENCHMARK</p>
        {modes.map((m) => (
          <div key={m.name} className="space-y-1">
            <div className="flex flex-wrap items-baseline justify-between text-[11px] gap-x-2 gap-y-0.5">
              <span className={m.best ? 'text-emerald-300 font-semibold' : 'text-slate-300'}>
                {m.name}
              </span>
              <span className="font-mono-label text-slate-400 shrink-0">{m.label}</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full ${m.best ? 'bg-emerald-400' : 'bg-slate-500'}`}
                style={{ width: `${m.hit}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function KubeHealMockUI({ expanded = false }: { expanded?: boolean }) {
  return (
    <div
      className={`h-full w-full flex flex-col justify-between bg-[#090E14] text-slate-100 p-4 sm:p-5 ${
        expanded ? '' : 'pb-12 sm:pb-12'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="font-mono-label text-[11px] font-semibold text-emerald-300">
            KubeHeal · Safe Kubernetes Incident Triage
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 font-mono-label text-[10px] text-emerald-300 shrink-0">
          <ShieldCheck className="h-3 w-3" />
          Read-Only RBAC
        </span>
      </div>

      {/* 3 Safety Lock Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 my-2.5">
        {['1. Read-Only Scan', '2. Policy Check', '3. PR-Only Output'].map((lock) => (
          <div
            key={lock}
            className="rounded-lg bg-emerald-950/35 border border-emerald-500/25 px-2 py-1.5 text-center font-mono-label text-[10px] text-emerald-300"
          >
            {lock}
          </div>
        ))}
      </div>

      {/* YAML Diff Preview */}
      <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono-label text-[11px] leading-relaxed">
        <p className="text-slate-400 mb-1.5">
          # Proposed GitHub PR #42 · OOMKilled detected in payment-api
        </p>
        <p className="text-slate-300">  resources:</p>
        <p className="text-slate-300">    limits:</p>
        <p className="text-rose-400 bg-rose-500/10 px-1.5 rounded">-     memory: &quot;128Mi&quot;</p>
        <p className="text-emerald-400 bg-emerald-500/10 px-1.5 rounded mt-0.5">
          +     memory: &quot;256Mi&quot;
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-slate-400 font-mono-label">
        <span>8 K8s workload types watched</span>
        <span className="text-emerald-400">Awaiting human merge ✓</span>
      </div>
    </div>
  );
}

export function ProjectPreview({ project, onExpand, expanded = false }: ProjectPreviewProps) {
  const renderInner = () => {
    if (project.previewType === 'screenshot' && project.screenshotPath) {
      return (
        <img
          src={project.screenshotPath}
          alt={`${project.title} live application screenshot`}
          className={
            expanded
              ? 'h-full w-full object-contain bg-[#090d12]'
              : 'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]'
          }
          loading="lazy"
          decoding="async"
        />
      );
    }

    switch (project.id) {
      case 'measured-rag':
        return <MeasuredRagMockUI expanded={expanded} />;
      case 'kubeheal':
      default:
        return <KubeHealMockUI expanded={expanded} />;
    }
  };

  const isScreenshot = project.previewType === 'screenshot' && Boolean(project.screenshotPath);

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-stage)] w-full ${
        isScreenshot ? 'aspect-[16/10]' : 'min-h-[260px]'
      } ${expanded ? '' : 'cursor-pointer'}`}
      onClick={!expanded ? onExpand : undefined}
      role={!expanded ? 'button' : undefined}
      tabIndex={!expanded ? 0 : undefined}
      aria-label={!expanded ? `Expand ${project.title} preview` : undefined}
      onKeyDown={
        !expanded && onExpand
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onExpand();
              }
            }
          : undefined
      }
    >
      {renderInner()}

      {!expanded && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            <Maximize2 className="h-3.5 w-3.5 text-emerald-400" />
            Expand preview
          </span>
        </div>
      )}
    </div>
  );
}
