import type { SimpleIcon } from 'simple-icons';
import {
  siAmazonwebservices,
  siAnthropic,
  siDocker,
  siFastapi,
  siGit,
  siGithub,
  siGithubactions,
  siGooglegemini,
  siHuggingface,
  siJavascript,
  siKubernetes,
  siLangchain,
  siMaplibre,
  siNextdotjs,
  siNumpy,
  siOpencv,
  siOpenjdk,
  siPandas,
  siPlotly,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siSqlite,
  siStreamlit,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
} from 'simple-icons';

interface BrandIconProps {
  iconKey: string;
  size?: number;
  className?: string;
}

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  python: siPython,
  typescript: siTypescript,
  javascript: siJavascript,
  java: siOpenjdk,
  pytorch: siPytorch,
  huggingface: siHuggingface,
  langchain: siLangchain,
  gemini: siGooglegemini,
  scikitlearn: siScikitlearn,
  opencv: siOpencv,
  fastapi: siFastapi,
  postgresql: siPostgresql,
  supabase: siSupabase,
  sqlite: siSqlite,
  pandas: siPandas,
  numpy: siNumpy,
  nextjs: siNextdotjs,
  react: siReact,
  tailwindcss: siTailwindcss,
  streamlit: siStreamlit,
  plotly: siPlotly,
  maplibre: siMaplibre,
  aws: siAmazonwebservices,
  docker: siDocker,
  kubernetes: siKubernetes,
  vercel: siVercel,
  git: siGit,
  github: siGithub,
  githubactions: siGithubactions,
  anthropic: siAnthropic,
};

// Dark monochrome icons that should adapt cleanly to theme text color
const MONOCHROME_KEYS = new Set(['nextjs', 'vercel', 'github', 'anthropic', 'sql']);

// High-contrast color overrides for simple-icons whose raw hex is too dark on Obsidian (#0D131B)
const ADAPTIVE_HEX_OVERRIDES: Record<string, string> = {
  java: '#F89820',
  aws: '#FF9900',
  langchain: '#10B981',
  pandas: '#818CF8',
  numpy: '#4DABCF',
  sqlite: '#38BDF8',
  plotly: '#636EFA',
};

export function BrandIcon({ iconKey, size = 18, className = '' }: BrandIconProps) {
  const si = SIMPLE_ICON_MAP[iconKey];

  if (si) {
    const isMono = MONOCHROME_KEYS.has(iconKey);
    const fill = isMono ? 'currentColor' : (ADAPTIVE_HEX_OVERRIDES[iconKey] ?? `#${si.hex}`);
    return (
      <svg
        role="img"
        aria-label={si.title}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={`shrink-0 ${className}`}
        fill={fill}
      >
        <path d={si.path} />
      </svg>
    );
  }

  // Clean bespoke vector marks for modern AI & data tools not in simple-icons
  switch (iconKey) {
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" stroke="#10B981" strokeWidth="1.8" />
        </svg>
      );
    case 'langgraph':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <circle cx="6" cy="12" r="2.6" stroke="#10B981" strokeWidth="1.8" />
          <circle cx="18" cy="7" r="2.6" stroke="#38BDF8" strokeWidth="1.8" />
          <circle cx="18" cy="17" r="2.6" stroke="#10B981" strokeWidth="1.8" />
          <path d="M8.5 11L15.4 8M8.5 13L15.4 16M18 9.6v4.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'mcp':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <rect x="3.5" y="5" width="7" height="14" rx="2" stroke="#10B981" strokeWidth="1.8" />
          <rect x="13.5" y="5" width="7" height="14" rx="2" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M10.5 9.5h3M10.5 14.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'rag':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <path d="M5 4.5h9l4 4V19.5H5V4.5z" stroke="#10B981" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="11.5" cy="13" r="3" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M13.8 15.3L16 17.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ragas':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <path d="M12 3l8 4v5c0 4.6-3.2 7.8-8 9-4.8-1.2-8-4.4-8-9V7l8-4z" stroke="#10B981" strokeWidth="1.8" />
          <path d="M8.8 12.2l2.2 2.2 4.4-4.6" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'groq':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <path d="M13.5 3L5.5 13h6l-1 8 8-10h-6l1-8z" stroke="#F97316" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'cohere':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <rect x="4" y="5" width="10" height="6" rx="3" fill="#39594D" />
          <rect x="10" y="13" width="10" height="6" rx="3" fill="#10B981" />
          <circle cx="17.5" cy="8" r="2.5" fill="#D18EE2" />
        </svg>
      );
    case 'chromadb':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <circle cx="9.5" cy="12" r="5" fill="#38BDF8" fillOpacity="0.85" />
          <circle cx="14.5" cy="12" r="5" fill="#F59E0B" fillOpacity="0.82" />
          <circle cx="12" cy="8.5" r="4" fill="#10B981" fillOpacity="0.85" />
        </svg>
      );
    case 'bm25':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <path d="M4 7h10M4 12h7M4 17h12" stroke="#10B981" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="17.5" cy="11.5" r="3" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M19.8 13.8L21.5 15.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'sentencetransformers':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <circle cx="5.5" cy="7" r="2" fill="#10B981" />
          <circle cx="5.5" cy="17" r="2" fill="#38BDF8" />
          <circle cx="18.5" cy="12" r="2.5" fill="#10B981" />
          <path d="M7.5 7.8L16 11.2M7.5 16.2L16 12.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'shap':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <path d="M12 4v16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
          <rect x="12" y="6" width="7" height="3.2" rx="1.2" fill="#10B981" />
          <rect x="6" y="10.8" width="6" height="3.2" rx="1.2" fill="#38BDF8" />
          <rect x="12" y="15.6" width="5" height="3.2" rx="1.2" fill="#10B981" />
        </svg>
      );
    case 'modal':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <rect x="4" y="4" width="16" height="16" rx="4" fill="#10B981" fillOpacity="0.18" stroke="#10B981" strokeWidth="1.8" />
          <path d="M7.5 15.5V8.5L12 13l4.5-4.5v7" stroke="#10B981" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} fill="none">
          <circle cx="12" cy="12" r="7" stroke="#10B981" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.5" fill="#10B981" />
        </svg>
      );
  }
}
