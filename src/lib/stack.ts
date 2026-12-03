export type StackCategoryId =
  | "languages"
  | "web-backend"
  | "data-storage"
  | "ai-agents"
  | "data-analytics"
  | "tooling";

export interface StackItem {
  name: string;
  usage: string;
  projectSlugs: string[];
}

export interface StackGroup {
  id: StackCategoryId;
  index: string;
  label: string;
  description: string;
  items: StackItem[];
}

export const PROJECT_SHORT_NAMES: Record<string, string> = {
  workloop: "Workloop",
  "workloop-ai-service": "Workloop AI",
  "agy-setup": "AGY-SETUP",
  "meko-standards-guard": "Meko Guard",
  kosera: "KOSERA",
  titipyuk: "TitipYuk",
  "krz-digishop": "KRZ DIGISHOP",
  "fraud-detection": "Fraud Detection",
  "telco-dashboard": "Telco TFI",
  "telco-churn": "Telco Churn",
};

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "languages",
    index: "01",
    label: "Languages",
    description: "Core programming languages used across web apps, services, and data pipelines.",
    items: [
      {
        name: "TypeScript",
        usage: "End-to-end type-safe APIs, React UIs, AST analyzers, and MCP servers.",
        projectSlugs: ["workloop", "meko-standards-guard", "kosera", "titipyuk"],
      },
      {
        name: "Python",
        usage: "ML fine-tuning, FastAPI inference services, CLI hooks, and analytics pipelines.",
        projectSlugs: [
          "workloop-ai-service",
          "agy-setup",
          "kosera",
          "fraud-detection",
          "telco-dashboard",
          "telco-churn",
        ],
      },
      {
        name: "SQL",
        usage: "Relational schema design, RLS policies, vector queries, and audit ledgers.",
        projectSlugs: ["workloop", "kosera", "titipyuk", "meko-standards-guard"],
      },
    ],
  },
  {
    id: "web-backend",
    index: "02",
    label: "Web & Backend",
    description: "Application frameworks, HTTP APIs, ORM layers, and streaming transport.",
    items: [
      {
        name: "Next.js",
        usage: "App Router web apps, API routes, SSR pages, and intercepting route modals.",
        projectSlugs: ["workloop", "kosera", "titipyuk"],
      },
      {
        name: "React",
        usage: "Interactive client workspaces, control plane UIs, and streaming AI drawers.",
        projectSlugs: ["workloop", "kosera", "titipyuk", "meko-standards-guard"],
      },
      {
        name: "FastAPI",
        usage: "Low-latency Python inference microservices and semantic embedding endpoints.",
        projectSlugs: ["workloop-ai-service", "kosera"],
      },
      {
        name: "Hono",
        usage: "Lightweight REST services backing the double-entry ledger test suite.",
        projectSlugs: ["meko-standards-guard"],
      },
      {
        name: "Astro",
        usage: "Zero-JS static storefront rendering with scoped CSS for fast initial paint.",
        projectSlugs: ["krz-digishop"],
      },
      {
        name: "Tailwind CSS & shadcn/ui",
        usage: "Consistent design systems, responsive layouts, and accessible UI primitives.",
        projectSlugs: ["workloop", "titipyuk", "kosera"],
      },
      {
        name: "Drizzle ORM",
        usage: "Type-safe SQL queries and versioned database migrations across services.",
        projectSlugs: ["workloop", "kosera", "meko-standards-guard"],
      },
      {
        name: "SSE Streaming & Auth",
        usage: "Token-by-token AI responses, HMAC/bcrypt OTP flows, and scoped API keys.",
        projectSlugs: ["workloop", "workloop-ai-service", "titipyuk"],
      },
    ],
  },
  {
    id: "data-storage",
    index: "03",
    label: "Data & Storage",
    description: "Relational databases, vector indexes, rate-limit caches, and object storage.",
    items: [
      {
        name: "PostgreSQL & Supabase",
        usage: "Primary transactional storage with Row-Level Security and scheduled cron jobs.",
        projectSlugs: ["workloop", "kosera", "titipyuk"],
      },
      {
        name: "pgvector (HNSW)",
        usage: "Approximate nearest-neighbor vector search across 7,000+ indexed listings.",
        projectSlugs: ["kosera"],
      },
      {
        name: "Upstash Redis",
        usage: "Serverless sliding-window rate limiting on unauthenticated review portals.",
        projectSlugs: ["workloop"],
      },
      {
        name: "SQLite",
        usage: "Local deterministic ledger verification and isolated integration fixtures.",
        projectSlugs: ["meko-standards-guard"],
      },
      {
        name: "YugabyteDB Meko",
        usage: "Shared 2-tier agent memory, knowledge base, and content-addressed artifacts.",
        projectSlugs: ["meko-standards-guard"],
      },
      {
        name: "Cloudflare R2",
        usage: "Private deliverable storage using browser-direct presigned URL uploads.",
        projectSlugs: ["workloop"],
      },
    ],
  },
  {
    id: "ai-agents",
    index: "04",
    label: "AI & Agent Systems",
    description: "Model fine-tuning, multi-adapter serving, embeddings, and agent guardrails.",
    items: [
      {
        name: "PyTorch, PEFT & QLoRA",
        usage: "4-bit adapter fine-tuning for domain-specific tool calling on Qwen2.5-7B.",
        projectSlugs: ["workloop-ai-service", "kosera"],
      },
      {
        name: "vLLM (Multi-LoRA)",
        usage: "Serving multiple domain LoRA adapters concurrently from one shared base model.",
        projectSlugs: ["workloop-ai-service"],
      },
      {
        name: "Hugging Face, Unsloth & TRL",
        usage: "Reproducible SFT training pipelines and clean held-out model evaluation.",
        projectSlugs: ["workloop-ai-service", "kosera"],
      },
      {
        name: "Sentence Embeddings (MiniLM)",
        usage: "384-dimensional multilingual query encoding for informal Indonesian search.",
        projectSlugs: ["kosera"],
      },
      {
        name: "MCP & Context Engineering",
        usage: "Cross-agent rules, PreInvocation lifecycle hooks, and lazy skill routing.",
        projectSlugs: ["agy-setup", "meko-standards-guard"],
      },
      {
        name: "AST Analysis (ts-morph & Graphify)",
        usage: "Deterministic structural code checks and scoped symbol graphs before edits.",
        projectSlugs: ["meko-standards-guard", "agy-setup"],
      },
    ],
  },
  {
    id: "data-analytics",
    index: "05",
    label: "Data Analytics & ML",
    description: "Data wrangling, predictive modeling, anomaly scoring, and visual reporting.",
    items: [
      {
        name: "Pandas & NumPy",
        usage: "Memory-downcasted ingestion, feature engineering, and tabular aggregations.",
        projectSlugs: ["fraud-detection", "telco-dashboard", "telco-churn"],
      },
      {
        name: "Scikit-learn",
        usage: "Threshold-tuned Random Forest and Logistic Regression risk routing models.",
        projectSlugs: ["fraud-detection", "telco-churn"],
      },
      {
        name: "Statistical Modeling & NLP",
        usage: "Multi-label review classification paired with rolling Z-Score anomaly alerts.",
        projectSlugs: ["telco-dashboard"],
      },
      {
        name: "Matplotlib & Seaborn",
        usage: "Diagnostic charts for class-imbalance curves, friction trends, and churn drivers.",
        projectSlugs: ["fraud-detection", "telco-dashboard", "telco-churn"],
      },
      {
        name: "Token & Cost Telemetry (tiktoken)",
        usage: "Measuring prompt token overhead reductions across agent retrieval benchmarks.",
        projectSlugs: ["meko-standards-guard", "agy-setup"],
      },
    ],
  },
  {
    id: "tooling",
    index: "06",
    label: "Tooling & Infra",
    description: "Containerization, deployment platforms, automated tests, and CLI workflows.",
    items: [
      {
        name: "Docker",
        usage: "Reproducible microservice packaging for FastAPI, embeddings, and pgvector.",
        projectSlugs: ["kosera", "workloop-ai-service"],
      },
      {
        name: "Vercel",
        usage: "Zero-config production hosting for Next.js web applications and cron hooks.",
        projectSlugs: ["workloop", "titipyuk"],
      },
      {
        name: "Vitest",
        usage: "Fast unit and regression test suites for AST guardrails and ledger invariants.",
        projectSlugs: ["meko-standards-guard"],
      },
      {
        name: "Git & Cross-Platform CLI",
        usage: "Versioned workflows, shell automation, and agent setup scripts across OSes.",
        projectSlugs: ["agy-setup", "workloop"],
      },
    ],
  },
];

export const TOTAL_STACK_ITEMS = STACK_GROUPS.reduce(
  (sum, group) => sum + group.items.length,
  0
);
