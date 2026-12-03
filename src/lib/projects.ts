export type ProjectCategory = "ai-systems" | "fullstack-web" | "data-analytics";

export type ProjectOriginType =
  | "open-source"
  | "hackathon"
  | "research"
  | "product"
  | "case-study";

export interface ProjectOrigin {
  type: ProjectOriginType;
  detail?: string;
}

export const PROJECT_ORIGIN_LABELS: Record<ProjectOriginType, string> = {
  "open-source": "Open Source",
  hackathon: "Hackathon",
  research: "Research",
  product: "Product",
  "case-study": "Case Study",
};

export function formatProjectOrigin(origin: ProjectOrigin): string {
  const base = PROJECT_ORIGIN_LABELS[origin.type];
  return origin.detail ? `${base} · ${origin.detail}` : base;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  origin: ProjectOrigin;
  summary: string;
  description: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  role: string;
  year: string;
  status: "production" | "archived" | "in-progress";
  repoUrl?: string;
  blogLink?: {
    label: string;
    href: string;
  };
}

export const projects: Project[] = [
  {
    slug: "workloop",
    title: "Workloop: AI-Integrated Task & Revision Workspace",
    category: "fullstack-web",
    origin: { type: "product" },
    summary:
      "API-first personal todo, recurring schedule, and versioned deliverable revision app with a Human-in-the-Loop AI assistant (Draft Approval Cards + BYOK), zero-login stakeholder portals, and direct Cloudflare R2 attachments.",
    description:
      "Workloop is a bilingual (Indonesian & English) AI-integrated todo, recurring schedule, and versioned deliverable revision workspace built with Next.js 15 App Router, React 19, Drizzle ORM, and PostgreSQL/Supabase across 17 tables (RLS and versioned migrations) and 44 route files (66 REST/SSE /api/v1/* endpoints) with scoped wl_live_ API keys and Zero-Config Preview Mode. External collaborators submit intake or review deliverables through zero-login portals (/p/[token] and /r/[token]) protected by SHA-256 token digests, scrypt-hashed PINs, fail-closed 12-hour HMAC-SHA256 HttpOnly cookies, and hybrid Upstash Redis/in-memory rate limiting. Browser uploads stream directly to private Cloudflare R2 via presigned URLs (HeadObject verified with cron cleanup), paired with pg_cron recurring schedules, multi-channel notifications (in-app, FCM HTTP v1, Resend/Brevo), and a streaming SSE AI Drawer powered by Workloop AI Service or AES-256-GCM encrypted BYOK providers where every write tool renders an editable Draft Confirmation Card before mutating database state.",
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Drizzle ORM",
      "PostgreSQL / Supabase",
      "Cloudflare R2",
      "SSE Streaming AI",
      "AES-256-GCM BYOK",
      "Upstash Redis",
    ],
    metrics: [
      { label: "API & Schema", value: "66 Endpoints / 17 Tables" },
      { label: "AI Assistant", value: "Draft Approval + BYOK" },
      { label: "Review Portals", value: "Zero-Login + R2 Direct" },
    ],
    role: "Full-stack & AI Systems Engineer",
    year: "2026",
    status: "production",
    repoUrl: "https://github.com/rizalkr/workloop",
    blogLink: {
      label: "Read Part 1: Full-stack Architecture",
      href: "/blog/workloop-part-1-architecture",
    },
  },
  {
    slug: "workloop-ai-service",
    title: "Workloop AI Service: Multi-LoRA Tool-Calling Engine",
    category: "ai-systems",
    origin: { type: "open-source" },
    summary:
      "QLoRA-tuned Qwen2.5-7B-Instruct tool-calling engine serving 3 domain adapters (workloop, kosera, portfolio) on one base model with 6 Human-in-the-Loop tools, 97.81% held-out pass rate, and an OOD-driven SFT feedback flywheel.",
    description:
      "A domain-specialized LLM inference and fine-tuning engine built on Qwen2.5-7B-Instruct using 4-bit QLoRA (r=16, lora_alpha=32, 2 epochs on NVIDIA L4, best_eval_loss 0.1317 at checkpoint-80) over 750 leakage-free multi-turn conversations (630 train / 60 val / 60 test, seed 42, UTC+7) across 9 categories. Six structured tools enforce strict Human-in-the-Loop safety: 3 read tools execute directly while 3 write-draft tools return Confirmation Cards rather than unconfirmed database writes. Adapters remain unmerged so FastAPI or persistent vLLM (--enable-lora --tool-call-parser hermes) serves workloop, kosera, and portfolio from one shared base model in VRAM behind a stateful SSE <tool_call> prefix filter. Evaluated via HF transformers + peft to eliminate Unsloth's inference token-duplication bug, lifting held-out pass rate from 60.58% to 97.81% (+37.23%) with 100% tool validity, 100% groundedness, and 0% glitches across 137 probes, while a 26-prompt unseen OOD WhatsApp-style benchmark (89.47% tool validity, 70.37% param extraction, 96.15% groundedness) motivates the ai_feedback -> sft_v2 retraining flywheel.",
    tech: [
      "Qwen2.5-7B (QLoRA)",
      "PyTorch / PEFT",
      "Unsloth / TRL",
      "vLLM Multi-LoRA",
      "FastAPI",
      "SSE Streaming",
      "Hermes Tool-Calling",
      "Hugging Face",
      "Python 3",
    ],
    metrics: [
      { label: "Held-Out Eval", value: "97.81% Pass" },
      { label: "Tool & Grounding", value: "100% Valid" },
      { label: "Multi-LoRA", value: "3 Adapters / 1 Base" },
    ],
    role: "AI Systems Engineer",
    year: "2026",
    status: "production",
    repoUrl: "https://github.com/rizalkr/workloop-ai-service",
    blogLink: {
      label: "Read Part 2: QLoRA & Multi-LoRA",
      href: "/blog/workloop-part-2-multilora-ai",
    },
  },
  {
    slug: "agy-setup",
    title: "AGY-SETUP: Context Engineering & Orchestrator Suite",
    category: "ai-systems",
    origin: { type: "open-source" },
    summary:
      "Cross-platform orchestration toolkit for Google Antigravity pairing Argon/Neon planners with Hydrogen executors across 6 presets, a stateful Context Guardian hook, and a 19-skill lazy router.",
    description:
      "Long agentic coding sessions stall when bloated tool schemas, redundant file reads, and mistimed compactions drain the context window. agy-setup enforces token discipline across three pillars: a Plan-Execute orchestrator splitting Gemini 4 Argon/Neon planners from Hydrogen executors across 6 presets, a stateful PreInvocation Python hook (context-guardian.py) tracking transcript.jsonl to enforce 'Never Compact Mid-Task', and an on-demand Skill Router indexing 5 core and 19 domain skills alongside Graphify AST subgraphs and project-scoped MCP.",
    tech: [
      "Plan-Execute (6 Presets)",
      "Context Guardian Hook",
      "Lazy Skill Router (19)",
      "Graphify AST",
      "Project-Scoped MCP",
      "Python 3",
      "Google Antigravity",
      "Cross-Platform CLI",
    ],
    metrics: [
      { label: "Plan-Execute (6 Presets)", value: "Argon/Neon + Hydrogen" },
      { label: "Context Guardian", value: "PreInvocation FSM" },
      { label: "Lazy Skill Router", value: "5 Core + 19 Domain" },
    ],
    role: "AI Systems & DX Engineer",
    year: "2026",
    status: "production",
    repoUrl: "https://github.com/rizalkr/agy-setup",
    blogLink: {
      label: "Read Engineering Case Study",
      href: "/blog/agy-setup-context-engineering",
    },
  },
  {
    slug: "meko-standards-guard",
    title: "Meko Standards Guard: Cross-Agent Governance Suite",
    category: "ai-systems",
    origin: { type: "hackathon", detail: "ContextCon" },
    summary:
      "Governed institutional memory and deterministic AST/PII guardrails backed by YugabyteDB Meko, sharing human-approved engineering invariants across Cursor, OpenCode, Codex, and Claude Code.",
    description:
      "AI coding agents normally start every session from zero and risk repeating historical incidents or polluting shared team context. Built for ContextCon by YugabyteDB Meko as a 5-package TypeScript monorepo, Meko Standards Guard codifies 8 financial and security ADRs (S1-S8) across all 5 Meko primitives: Knowledge Base, 2-tier Private/Shared Memory, Conversations, Content-Addressed Artifacts, and Self-Learning. A deterministic ts-morph AST and PII taint analyzer paired with a Hono/Drizzle/SQLite double-entry ledger test suite gates code diffs, quarantines violations in agent-private memory until human promotion via CLI or local Control Plane UI, and cuts prompt tokens by 88.8% (9,725 -> 1,089 via tiktoken/cl100k_base over live Meko retrieval payloads) across a reproducible 5-task fixture benchmark.",
    tech: [
      "TypeScript",
      "YugabyteDB Meko",
      "MCP Server",
      "ts-morph AST",
      "Hono",
      "Drizzle ORM",
      "SQLite",
      "React / Vite",
      "Vitest",
      "tiktoken",
    ],
    metrics: [
      { label: "Prompt Token Cut", value: "-88.8%" },
      { label: "Meko Primitives", value: "5 / 5 Integrated" },
      { label: "Enforced ADRs", value: "8 Rules (S1-S8)" },
    ],
    role: "AI Systems & Backend Engineer",
    year: "2026",
    status: "production",
    repoUrl: "https://github.com/rizalkr/meko-standards-guard",
  },
  {
    slug: "kosera",
    title: "KOSERA: AI-Powered Property Search Engine",
    category: "ai-systems",
    origin: { type: "research" },
    summary:
      "Hybrid AI boarding-house search engine pairing a QLoRA-tuned Qwen2.5-7B-Instruct assistant with MiniLM-L12-v2 384d embeddings and pgvector HNSW across 7,000 indexed listings.",
    description:
      "Standard property portals force renters into rigid SQL filters that fail on informal Indonesian queries, while ranking thousands of listings with an LLM alone is too slow. Kosera splits retrieval and reasoning across microservices: a CPU FastAPI service encodes queries into 384-dimensional vectors via paraphrase-multilingual-MiniLM-L12-v2 for pgvector HNSW search (7,000 indexed listings), and a QLoRA-tuned Qwen2.5-7B-Instruct model (trained on 750 leakage-free conversations, 91.75% eval pass rate, 100% groundedness) extracts tool-call JSON and explains Profile Matching SPK scores.",
    tech: [
      "Qwen2.5-7B (QLoRA)",
      "MiniLM-L12-v2",
      "pgvector (HNSW)",
      "Next.js 15",
      "FastAPI",
      "PostgreSQL 16",
      "Drizzle ORM",
      "PyTorch / PEFT",
      "Docker",
      "TypeScript",
    ],
    metrics: [
      { label: "LLM (QLoRA SFT)", value: "Qwen2.5-7B" },
      { label: "Embedding (384d)", value: "MiniLM-L12-v2" },
      { label: "pgvector HNSW", value: "7,000 Indexed" },
    ],
    role: "Full-stack Engineer",
    year: "2026",
    status: "in-progress",
    repoUrl: "https://github.com/rizalkr/kosera-spk",
    blogLink: {
      label: "Read 6-Part Engineering Series",
      href: "/blog/kosera-part-1",
    },
  },
  {
    slug: "titipyuk",
    title: "TitipYuk Semarang",
    category: "fullstack-web",
    origin: { type: "product" },
    summary:
      "Luggage storage booking platform built on Next.js 14 and Supabase featuring bcrypt-hashed Email OTP verification and a domain-scoped streaming AI assistant.",
    description:
      "Built end-to-end with Next.js 14 App Router and Supabase for luggage storage operations in Semarang. Replaces default magic links with a custom 6-digit Email OTP flow delivered via Mailry API, hashed with bcrypt in PostgreSQL, and throttled to one request per 60 seconds with a 10-minute TTL. Includes a Lunos AI support assistant across 4 REST endpoints that streams token responses in real time and persists per-user conversation history under strict Row-Level Security (RLS).",
    tech: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Supabase Auth",
      "shadcn/ui",
      "Lunos AI",
      "Mailry API",
      "Vercel",
    ],
    metrics: [
      { label: "Auth System", value: "Email OTP + bcrypt" },
      { label: "AI Chatbot", value: "Streaming + History" },
      { label: "Chat Endpoints", value: "4 REST API" },
    ],
    role: "Full-stack Engineer",
    year: "2025",
    status: "in-progress",
    repoUrl: "https://github.com/rizalkr/titipyuk",
  },
  {
    slug: "krz-digishop",
    title: "KRZ DIGISHOP",
    category: "fullstack-web",
    origin: { type: "product" },
    summary:
      "Zero-JS Astro.js storefront for AI software and VPN subscriptions engineered with scoped CSS, category filtering, and instant static asset delivery.",
    description:
      "Marketing storefronts for digital subscriptions often suffer from heavy client-side JavaScript bundles that delay initial paint on mobile networks. KRZ DIGISHOP uses Astro.js static generation with a zero-JS default baseline, scoped CSS custom properties, and custom SVG iconography across 6 conversion sections (Hero, Features, Filterable Product Grid, About, Testimonials, Footer). Delivers instant first-load rendering with a high-contrast dark purple and lime-green visual hierarchy.",
    tech: [
      "Astro.js",
      "Scoped CSS",
      "Space Grotesk",
      "Inter",
      "Custom SVG Icons",
      "Google Fonts",
    ],
    metrics: [
      { label: "Architecture", value: "Astro Static" },
      { label: "Page Sections", value: "6 Conversion Blocks" },
      { label: "Client JS Baseline", value: "0 KB Default" },
    ],
    role: "Frontend Engineer",
    year: "2025",
    status: "production",
    repoUrl: "https://github.com/rizalkr/krz-digishop",
  },
  {
    slug: "fraud-detection",
    title: "Fraud Detection Decision Engine",
    category: "data-analytics",
    origin: { type: "case-study" },
    summary:
      "Random Forest risk engine that replaces binary fraud flags with a 3-tier routing pipeline (Approve / Auth / Manual Review), catching 65.4% of fraud at 3.06% customer friction.",
    description:
      "Binary fraud classifiers either block legitimate buyers or overwhelm analysts with false positives. This pipeline ingests 2.06 GB of raw e-commerce transactions, cutting memory usage by 55% (down to 922 MB) through selective imputation and numeric downcasting. Benchmarked against a Logistic Regression baseline, the Random Forest classifier routes transactions into three operational tiers—Approve, Step-Up Authentication, and Manual Review—capturing 65.4% of actual fraud while restricting manual or step-up friction to 3.06% of total volume.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "Logistic Regression",
      "Matplotlib",
      "Seaborn",
    ],
    metrics: [
      { label: "Memory Reduction", value: "55%" },
      { label: "Fraud Recall", value: "65.4%" },
      { label: "Intervention Rate", value: "3.06%" },
    ],
    role: "Data Analyst",
    year: "2025",
    status: "archived",
    repoUrl: "https://github.com/rizalkr/fraud_detection",
  },
  {
    slug: "telco-dashboard",
    title: "Telco Portfolio Dashboard & Incident Detection",
    category: "data-analytics",
    origin: { type: "case-study" },
    summary:
      "NLP anomaly detection pipeline that classifies raw app reviews and flags infrastructure incidents using a 7-day Telco Friction Index and 14-day rolling Z-Score (> 2.0 SD).",
    description:
      "App store reviews spike during network outages and buggy releases, but manual triage is too slow for incident response. This Python pipeline runs multi-label NLP classification to sort raw customer reviews into Network, Pricing, and App/System defects. It aggregates daily complaint velocity into a 7-day Moving Average Telco Friction Index (TFI) paired with a 14-day rolling Z-Score model, triggering automated incident alerts whenever complaint volume breaches 2.0 standard deviations above baseline.",
    tech: [
      "Python",
      "Pandas",
      "NLP",
      "Matplotlib",
      "Seaborn",
      "NumPy",
      "Statistical Modeling",
    ],
    metrics: [
      { label: "TFI Window", value: "7-day MA" },
      { label: "Z-Score Window", value: "14-day Rolling" },
      { label: "Anomaly Threshold", value: "> 2.0 SD" },
    ],
    role: "Data Analyst",
    year: "2025",
    status: "archived",
    repoUrl: "https://github.com/rizalkr/provider_tfi",
  },
  {
    slug: "telco-churn",
    title: "Telco Customer Churn Prediction & Retention Strategy",
    category: "data-analytics",
    origin: { type: "case-study" },
    summary:
      "Threshold-tuned Logistic Regression pipeline across 7,000+ telecom accounts achieving 87% churn recall and automated 3-tier CSV routing for retention teams.",
    description:
      "Analyzes 7,000+ telecom customer records to correct survivorship bias in tenure metrics and isolate the contract and billing drivers behind early churn. After imputing missing new-account financials and encoding a 30-dimensional orthogonal feature matrix (drop_first=True to prevent multicollinearity), a class-balanced Logistic Regression model was tuned from the default 0.50 decision threshold to 0.40. The shift lifts churn recall to 87% and feeds a 3-tier risk router (High, Medium, Low) that exports action-ready CSVs for retention operations.",
    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Logistic Regression",
      "NumPy",
      "Matplotlib",
      "Seaborn",
    ],
    metrics: [
      { label: "Churn Recall", value: "87%" },
      { label: "Threshold", value: "0.4" },
      { label: "Feature Dimensions", value: "30" },
    ],
    role: "Data Analyst",
    year: "2025",
    status: "archived",
    repoUrl: "https://github.com/rizalkr/telco_churn",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
