export type TechCategory =
  | 'All'
  | 'Languages'
  | 'AI / ML & Agents'
  | 'Backend & Data'
  | 'Frontend & UI'
  | 'Cloud & DevOps';

export interface TechItem {
  name: string;
  category: Exclude<TechCategory, 'All'>;
  iconKey: string;
  featured?: boolean;
}

export interface ProjectStat {
  label: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: 'rentillect' | 'datagenie' | 'skycast' | 'measured-rag' | 'kubeheal';
  indexLabel: string;
  title: string;
  subtitle: string;
  roleTag: string;
  plainHeadline: string;
  summary: string;
  stats: ProjectStat[];
  bullets: string[];
  tech: { name: string; iconKey: string }[];
  liveUrl?: string;
  githubUrl?: string;
  previewType: 'screenshot' | 'interactive';
  screenshotPath?: string;
  previewCaption: string;
}

export const SITE_CONFIG = {
  name: 'Muhammad Ahsan Kamran',
  shortName: 'Ahsan',
  roleKicker: 'Muhammad Ahsan Kamran · AI & Data Science Engineer',
  headlineLine1: 'Models that think.',
  headlineLine2: 'Systems that ship.',
  intro:
    'I build practical AI tools, data systems, and web apps. I like keeping things clear, measurable, and genuinely useful.',
  availability:
    'Open to Onsite (Islamabad / Rawalpindi), Hybrid & Remote Roles · Available Immediately',
  location: 'Islamabad / Rawalpindi, Pakistan · Onsite, Hybrid & Remote Worldwide (UTC+5)',
  email: 'ahsankamran613@gmail.com',
  linkedin: 'https://linkedin.com/in/ahsan-kamran-8475b5249',
  github: 'https://github.com/ahsankamran613-svg',
  resumeUrl: '/resume.pdf',
};

export const EDUCATION = {
  institution: 'COMSATS University Islamabad',
  campus: 'Islamabad Campus',
  degree: 'Bachelor of Science in Data Science',
  cgpa: '3.16 / 4.0',
  graduation: 'Graduating December 2026',
  courses: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Mining',
    'Statistical Methods for DS',
    'Data Structures & Algorithms',
    'Database Systems',
    'OOP',
    'Computer Networks',
    'Probability & Statistics',
    'Big Data Analytics',
  ],
};

export const EXPERIENCE = [
  {
    company: 'Fauji Cement Company Limited (FCCL)',
    role: 'IT / MIS Intern',
    location: 'Rawalpindi, Pakistan',
    period: 'Jun 2026 – Jul 2026',
    bullets: [
      'Set up workstation LAN connections through enterprise network switches and built standard RJ-45 Ethernet cables (T568A/B).',
      'Observed Head Office server-room infrastructure, departmental network routing, and day-to-day enterprise IT operations.',
      'Prepared clear technical documentation and presentations covering IP addressing, subnetting, and office network (LAN) layouts.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Introduction to Model Context Protocol (MCP)',
    issuer: 'Anthropic · Claude Academy',
    focus: 'Connecting AI models safely to external tools and live data',
    url: 'https://academy.claude.com/verify/7c3aad1101b0b2f1e06b8e1dc9880825',
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic · Claude Academy',
    focus: 'Structured AI collaboration, evaluation, and practical deployment',
    url: 'https://academy.claude.com/verify/90f8805498db12033c2ac72b3ce8da0a',
  },
  {
    title: 'AI Capabilities & Limitations',
    issuer: 'Anthropic · Claude Academy',
    focus: 'Understanding where LLMs excel, where they fail, and how to guardrail them',
    url: 'https://academy.claude.com/verify/257ee39a9e4a5dcfda2ec41a535d8cd4',
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  'All',
  'Languages',
  'AI / ML & Agents',
  'Backend & Data',
  'Frontend & UI',
  'Cloud & DevOps',
];

export const TECH_STACK: TechItem[] = [
  // Languages
  { name: 'Python', category: 'Languages', iconKey: 'python', featured: true },
  { name: 'TypeScript', category: 'Languages', iconKey: 'typescript', featured: true },
  { name: 'JavaScript', category: 'Languages', iconKey: 'javascript' },
  { name: 'Java', category: 'Languages', iconKey: 'java' },
  { name: 'SQL', category: 'Languages', iconKey: 'sql', featured: true },
  { name: 'R', category: 'Languages', iconKey: 'r' },

  // AI / ML & Agents
  { name: 'PyTorch', category: 'AI / ML & Agents', iconKey: 'pytorch', featured: true },
  { name: 'Hugging Face', category: 'AI / ML & Agents', iconKey: 'huggingface', featured: true },
  { name: 'Sentence-Transformers', category: 'AI / ML & Agents', iconKey: 'sentencetransformers' },
  { name: 'LangChain', category: 'AI / ML & Agents', iconKey: 'langchain', featured: true },
  { name: 'LangGraph', category: 'AI / ML & Agents', iconKey: 'langgraph', featured: true },
  { name: 'RAG', category: 'AI / ML & Agents', iconKey: 'rag' },
  { name: 'MCP SDK', category: 'AI / ML & Agents', iconKey: 'mcp', featured: true },
  { name: 'Ragas', category: 'AI / ML & Agents', iconKey: 'ragas' },
  { name: 'Gemini API', category: 'AI / ML & Agents', iconKey: 'gemini', featured: true },
  { name: 'Groq API', category: 'AI / ML & Agents', iconKey: 'groq' },
  { name: 'Cohere Rerank', category: 'AI / ML & Agents', iconKey: 'cohere' },
  { name: 'FlashRank', category: 'AI / ML & Agents', iconKey: 'flashrank' },
  { name: 'Scikit-learn', category: 'AI / ML & Agents', iconKey: 'scikitlearn', featured: true },
  { name: 'SHAP / LIME', category: 'AI / ML & Agents', iconKey: 'shap' },
  { name: 'OpenCV', category: 'AI / ML & Agents', iconKey: 'opencv' },

  // Backend & Data
  { name: 'FastAPI', category: 'Backend & Data', iconKey: 'fastapi', featured: true },
  { name: 'Node.js', category: 'Backend & Data', iconKey: 'nodejs' },
  { name: 'PostgreSQL', category: 'Backend & Data', iconKey: 'postgresql', featured: true },
  { name: 'SQL Server', category: 'Backend & Data', iconKey: 'sqlserver' },
  { name: 'Supabase', category: 'Backend & Data', iconKey: 'supabase', featured: true },
  { name: 'ChromaDB', category: 'Backend & Data', iconKey: 'chromadb' },
  { name: 'BM25', category: 'Backend & Data', iconKey: 'bm25' },
  { name: 'SQLite', category: 'Backend & Data', iconKey: 'sqlite' },
  { name: 'Pandas', category: 'Backend & Data', iconKey: 'pandas', featured: true },
  { name: 'NumPy', category: 'Backend & Data', iconKey: 'numpy' },

  // Frontend & UI
  { name: 'Next.js', category: 'Frontend & UI', iconKey: 'nextjs', featured: true },
  { name: 'React', category: 'Frontend & UI', iconKey: 'react', featured: true },
  { name: 'Tailwind CSS', category: 'Frontend & UI', iconKey: 'tailwindcss', featured: true },
  { name: 'Streamlit', category: 'Frontend & UI', iconKey: 'streamlit', featured: true },
  { name: 'Plotly', category: 'Frontend & UI', iconKey: 'plotly' },
  { name: 'MapLibre GL', category: 'Frontend & UI', iconKey: 'maplibre' },

  // Cloud & DevOps
  { name: 'AWS EC2', category: 'Cloud & DevOps', iconKey: 'aws', featured: true },
  { name: 'Modal (T4 GPU)', category: 'Cloud & DevOps', iconKey: 'modal', featured: true },
  { name: 'Docker', category: 'Cloud & DevOps', iconKey: 'docker', featured: true },
  { name: 'Kubernetes', category: 'Cloud & DevOps', iconKey: 'kubernetes', featured: true },
  { name: 'Vercel', category: 'Cloud & DevOps', iconKey: 'vercel', featured: true },
  { name: 'Git & GitHub', category: 'Cloud & DevOps', iconKey: 'github' },
  { name: 'GitHub Actions', category: 'Cloud & DevOps', iconKey: 'githubactions' },
  { name: 'Pytest', category: 'Cloud & DevOps', iconKey: 'pytest' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rentillect',
    indexLabel: '01',
    title: 'Rentillect (FYP)',
    subtitle: 'Bilingual Rental & Legal AI Platform for Pakistan',
    roleTag: 'Final Year Project · Full-Stack AI',
    plainHeadline:
      'A 9-module rental marketplace and legal helper built for Pakistan — understands both English and Roman Urdu across 6 regions.',
    summary:
      'Finding a house or checking tenancy laws in Pakistan is messy and full of scattered info. Rentillect brings 9 modules together across 6 Pakistani regions so tenants and landlords can search naturally in English or Roman Urdu, verify ID cards automatically, run contract safety checks, and keep private data locked.',
    stats: [
      { label: '42% → 91% Roman Urdu', highlight: true },
      { label: '100% contract safety' },
      { label: '0 data leaks' },
      { label: '9 modules · 6 regions' },
    ],
    bullets: [
      'Lifted Roman Urdu legal and listing search accuracy from 42% to 91% using a fine-tuned bilingual AI pipeline hosted on Modal GPU.',
      'Achieved 100% contract safety check accuracy while locking private user records and chats behind Supabase Row-Level Security with zero private data leaks.',
      'Built automatic Pakistani ID card (CNIC) verification with computer vision and Gemini Vision across a 9-module platform covering 6 Pakistani regions.',
    ],
    tech: [
      { name: 'Next.js', iconKey: 'nextjs' },
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'PyTorch', iconKey: 'pytorch' },
      { name: 'Gemini API', iconKey: 'gemini' },
      { name: 'Modal GPU', iconKey: 'modal' },
      { name: 'Supabase', iconKey: 'supabase' },
    ],
    liveUrl: 'https://rentillect-web.vercel.app/',
    githubUrl: 'https://github.com/ahsankamran613-svg/Rentillect_fyp',
    previewType: 'screenshot',
    screenshotPath: '/previews/rentillect.jpg',
    previewCaption:
      'Rentillect live web platform — interactive MapLibre GL listings across 6 Pakistani jurisdictions with Cantonment Rent Law tags, bilingual AI legal search (42% → 91% accuracy), and CNIC verification.',
  },
  {
    id: 'datagenie',
    indexLabel: '02',
    title: 'DataGenie',
    subtitle: 'Plain-English AI Data & SQL Analyst',
    roleTag: 'Agentic Analytics · Deployed Live',
    plainHeadline:
      'Ask messy spreadsheets or databases questions in plain English — get verified math, clean SQL, anomaly flags, and instant charts.',
    summary:
      'Non-technical teams often wait days for simple spreadsheet or database answers, while basic AI chatbots make up numbers. DataGenie writes real read-only SQL queries, checks its own mistakes up to 3 times automatically, flags unusual data spikes, and visualizes verified results with interactive charts.',
    stats: [
      { label: '212 automated tests', highlight: true },
      { label: '3× self-fixing queries' },
      { label: '100% read-only safe' },
    ],
    bullets: [
      'Uses a self-correcting LangGraph agent loop with automatic Groq model failover: if a SQL query errors out or a model hits a rate limit, DataGenie recovers and fixes it automatically.',
      'Enforces a strict read-only database guard over PostgreSQL and uploaded files, and runs IsolationForest anomaly detection to highlight unusual outliers in plain language.',
      'Backed by 212 automated tests covering edge cases, messy CSV uploads, chart generation, and error recovery.',
    ],
    tech: [
      { name: 'Python', iconKey: 'python' },
      { name: 'LangGraph', iconKey: 'langgraph' },
      { name: 'Groq API', iconKey: 'groq' },
      { name: 'Streamlit', iconKey: 'streamlit' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'Plotly', iconKey: 'plotly' },
    ],
    liveUrl: 'https://datagenie-analytics.streamlit.app/',
    githubUrl: 'https://github.com/ahsankamran613-svg/DataGenie',
    previewType: 'screenshot',
    screenshotPath: '/previews/datagenie.png',
    previewCaption:
      'DataGenie live Streamlit app — ask questions in plain English, run self-checking read-only SQL with Groq failover, spot anomalies, and explore interactive Plotly charts.',
  },
  {
    id: 'skycast',
    indexLabel: '03',
    title: 'SkyCast',
    subtitle: 'Live Lahore Weather & Air-Quality Forecaster',
    roleTag: 'ML Forecasting · Multi-Agent Alerts',
    plainHeadline:
      'Tracks live Lahore weather and air quality, competes 5 forecasting models automatically, explains every prediction, and writes plain-English health alerts.',
    summary:
      'Lahore faces rapid shifts in smog and heat. SkyCast pulls 8 live environmental metrics, competes 5 machine-learning and PyTorch LSTM models for the sharpest 24-hour forecast, explains predictions with SHAP and LIME, and uses 4 LangGraph AI helpers to turn raw numbers into practical health advice.',
    stats: [
      { label: '8 live metrics', highlight: true },
      { label: '5 competing models' },
      { label: 'SHAP / LIME explained' },
    ],
    bullets: [
      'Continuously compares 5 forecasting models—including a PyTorch LSTM—on live Lahore AQI and weather streams so the dashboard always serves the winning 24-hour forecast.',
      'Explains why each forecast looks the way it does using SHAP and LIME feature breakdowns, and triggers automatic retraining via GitHub Actions whenever weather patterns shift.',
      'Coordinates 4 LangGraph AI assistants to summarize outdoor safety, mask advisories, and commute windows in simple everyday language.',
    ],
    tech: [
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'React', iconKey: 'react' },
      { name: 'PyTorch (LSTM)', iconKey: 'pytorch' },
      { name: 'LangGraph', iconKey: 'langgraph' },
      { name: 'SHAP / LIME', iconKey: 'shap' },
      { name: 'Docker', iconKey: 'docker' },
    ],
    liveUrl: 'https://sky-cast-seven-delta.vercel.app/',
    githubUrl: 'https://github.com/ahsankamran613-svg/SkyCast',
    previewType: 'screenshot',
    screenshotPath: '/previews/skycast.png',
    previewCaption:
      'SkyCast live dark-mode dashboard — real-time Lahore weather and AQI monitoring (310 US AQI alert), 5-model forecast arena with PyTorch LSTM, SHAP/LIME explanations, and LangGraph drift alerts.',
  },
  {
    id: 'measured-rag',
    indexLabel: '04',
    title: 'Measured RAG',
    subtitle: 'Honest Document Q&A & Benchmark Engine (EvalRag)',
    roleTag: 'Evaluation-First RAG · Zero Hallucination',
    plainHeadline:
      'An honest document search engine that cites every single answer, refuses to guess when info is missing, and proves its speed on a 50-question benchmark.',
    summary:
      'Most document chatbots happily invent facts when a PDF does not contain the answer. Measured RAG benchmarks 4 retrieval modes across a 50-question automated Ragas suite—proving that Hybrid search (BM25 + vectors via RRF) beats Cohere reranking on MRR@5 (98.2% vs. 97.6%, with 100% Hit@5) while running nearly twice as fast (4.2s vs. 7.6s).',
    stats: [
      { label: '98.2% MRR@5 · 100% Hit@5', highlight: true },
      { label: '4.2s vs 7.6s (~2× faster)' },
      { label: '50-Q Ragas benchmark' },
    ],
    bullets: [
      'Ran a 50-question automated Ragas benchmark across 4 retrieval modes: Hybrid search (BM25 + ChromaDB vectors via RRF) beat Cohere reranking on MRR@5 (98.2% vs. 97.6%) with 100% Hit@5 while running nearly 2× faster (4.2s vs. 7.6s).',
      'Evaluated with Ragas and powered by Gemini API for 100% Faithfulness and 100% Refusal Accuracy—citing exact source chunks and refusing cleanly when a question goes outside the uploaded documents.',
      'Surfaces exact speed-vs-accuracy trade-offs side by side so teams can pick the right retrieval strategy with evidence instead of guesswork.',
    ],
    tech: [
      { name: 'Python', iconKey: 'python' },
      { name: 'ChromaDB', iconKey: 'chromadb' },
      { name: 'BM25', iconKey: 'bm25' },
      { name: 'Gemini API', iconKey: 'gemini' },
      { name: 'Cohere Rerank', iconKey: 'cohere' },
      { name: 'FlashRank', iconKey: 'flashrank' },
      { name: 'Ragas', iconKey: 'ragas' },
    ],
    githubUrl: 'https://github.com/ahsankamran613-svg/EvalRag',
    previewType: 'interactive',
    previewCaption:
      'Measured RAG (EvalRag) benchmark console — 50-question automated Ragas suite showing Hybrid (RRF) achieving 98.2% MRR@5 and 100% Hit@5 in 4.2s vs. 7.6s with reranking.',
  },
  {
    id: 'kubeheal',
    indexLabel: '05',
    title: 'KubeHeal',
    subtitle: 'Safe AI Incident Triage for Kubernetes',
    roleTag: 'Cloud Reliability · MCP & Safety Locks',
    plainHeadline:
      'A careful AI helper that catches crashing cloud apps, finds the root cause, and opens a human-reviewed GitHub fix — never touching live servers directly.',
    summary:
      'When a cloud container crashes at 2 AM, engineers waste precious time digging through logs and YAML files. KubeHeal inspects failing clusters in strict read-only mode across 8 Kubernetes workload types, diagnoses the crash, and opens a clean GitHub Pull Request for a human to approve.',
    stats: [
      { label: '3-layer safety lock', highlight: true },
      { label: '8 K8s workload types' },
      { label: 'Zero live edits' },
    ],
    bullets: [
      'Protected by a 3-layer safety lock (read-only Kubernetes RBAC, policy validation, and Git-only PR output) so the AI can never mutate a live cluster.',
      'Watches 8 Kubernetes workload types (Deployments, StatefulSets, DaemonSets, Jobs, CronJobs, Pods, ReplicaSets, and Rollouts) for crashes like out-of-memory errors, bad config, or broken image tags, and drafts safe YAML fixes with memory caps.',
      'Built with Model Context Protocol (MCP) tools and GitHub Actions CI so every suggested patch is auditable, testable, and under human control.',
    ],
    tech: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Kubernetes', iconKey: 'kubernetes' },
      { name: 'Docker', iconKey: 'docker' },
      { name: 'MCP SDK', iconKey: 'mcp' },
      { name: 'GitHub Actions', iconKey: 'githubactions' },
      { name: 'FastAPI', iconKey: 'fastapi' },
    ],
    githubUrl: 'https://github.com/ahsankamran613-svg/KubeHeal',
    previewType: 'interactive',
    previewCaption:
      'KubeHeal triage console — read-only inspection across 8 Kubernetes workload types, 3-layer safety lock status, and human-reviewed GitHub Pull Request diff.',
  },
];
