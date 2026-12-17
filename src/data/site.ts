export const site = {
  owner: 'Ambadi Koushik',
  shortName: 'Koushik',
  role: 'AI/ML Engineer · Data & AI systems',
  location: 'Hyderabad, India · open to relocation',
  availability: 'Open to full-time opportunities and freelance work',
  email: 'koushikambadi.jobs@gmail.com',
  intro:
    'I build applied AI systems, engineering automation, and data workflows that remain understandable when models are imperfect. My focus is reducing manual error and repetitive work through evidence, deterministic checks, and context-aware automation.',
  bio:
    'I am an AI/ML Engineer based in Hyderabad, working across retrieval, LLM applications, engineering automation, data pipelines, and evaluation. I began at Incedo in October 2023, moving from an internship into full-time data and AI engineering work, and joined Navtech Electronics in July 2025 to work on applied AI and ML systems. Across professional and personal projects, I gravitate toward systems that make source authority, limitations, and failure visible: retrieval pipelines with grounded evaluation, developer tools built on structural evidence, bounded agent workflows, and deterministic analytics. I am especially interested in the intersection of finance and AI, and in applications that replace repetitive clerical work with reviewable, history-aware decisions.',
  currentFocus: [
    'Evidence-grounded retrieval, RAG evaluation, and dependable LLM applications',
    'Engineering automation, developer tools, and bounded agent workflows',
    'Finance and AI systems built around traceable, data-driven decisions'
  ],
  principles: [
    {
      number: '01',
      title: 'Keep facts in charge.',
      text: 'Models can propose, classify, or rank. Source records, deterministic validation, and explicit approval keep authority over consequential results.'
    },
    {
      number: '02',
      title: 'Design for the real workflow.',
      text: 'A useful system accounts for existing data, repeated manual steps, operational constraints, and how a person will inspect or correct the output.'
    },
    {
      number: '03',
      title: 'Make failure inspectable.',
      text: 'Typed contracts, persisted evidence, regression fixtures, and explicit limitations make a partial or failed result more useful than a confident black box.'
    }
  ],
  socials: [
    { label: 'GitHub', value: 'github.com/Koushik-Ambadi', href: 'https://github.com/Koushik-Ambadi' },
    { label: 'LinkedIn', value: 'linkedin.com/in/ambadi-koushik', href: 'https://www.linkedin.com/in/ambadi-koushik' },
    { label: 'Email', value: 'koushikambadi.jobs@gmail.com', href: 'mailto:koushikambadi.jobs@gmail.com' }
  ],
  experience: [
    {
      period: 'Jul 2025 — present',
      organization: 'Navtech Electronics · Hyderabad',
      title: 'Applied AI/ML engineering · functional scope',
      description:
        'Applied AI and engineering automation spanning retrieval, code intelligence, variable naming, LLM evaluation and fine-tuning experiments, document generation, local-model assessment, and a computer-vision proof of concept. Also contributed to company-wide AI adoption and usage evaluation. Employer attribution is owner-supplied; proprietary implementation and adoption details remain private.'
    },
    {
      period: 'Oct 2023 — Jul 2025',
      organization: 'Incedo · Hyderabad',
      title: 'Data & AI engineering · functional scope',
      description:
        'Joined as an intern and moved to full-time in January 2024. Worked across PySpark validation and cleaning, GCP and BigQuery data workflows, analytics-ready datasets, predictive network maintenance, and a Teradata-to-BigQuery migration proof of concept. Client identity, production scale, and unsourced impact are intentionally excluded.'
    },
    {
      period: '2019 — 2023',
      organization: 'SRM University-AP, Andhra Pradesh',
      title: 'B.Tech · Computer Science and Engineering, AI/ML specialization',
      description:
        'Studied core computer science and AI subjects including databases, operating systems, theory of computation, computer networks, soft computing, machine learning, and artificial intelligence.'
    }
  ],
  desiredWork:
    'Applied AI roles where retrieval, automation, data, and software engineering meet—especially systems that reduce repeated manual work, improve monitoring, and support evidence-backed decisions.',
  capabilities: [
    {
      number: '01',
      title: 'Retrieval & LLM Evaluation',
      text: 'Hybrid dense/sparse retrieval, reranking trade-offs, benchmark design (Recall@k, MRR, token budgets), and fine-tuning loss-masking diagnostics.'
    },
    {
      number: '02',
      title: 'Bounded Agent & MCP Systems',
      text: 'Typed MCP tool contracts, prepare/commit approval gates, immutable provenance separation, and schema-constrained structured generation.'
    },
    {
      number: '03',
      title: 'Compiler & Code Intelligence',
      text: 'CMake compilation databases, libclang AST/declaration extraction, static scope checks, and deterministic validation before model calls.'
    },
    {
      number: '04',
      title: 'Data & Deterministic Analytics',
      text: 'Python service engineering, SQLite/migration discipline, scraping with hybrid ranking, and reproducible synthetic fixture QA.'
    }
  ],
  technicalStack: [
    'Python',
    'Retrieval-Augmented Generation (RAG)',
    'LLM Evaluation (Recall@k, MRR)',
    'Model Context Protocol (MCP)',
    'Agent Workflows & Prepare/Commit Gates',
    'libclang & CMake Static Analysis',
    'SQLite',
    'PySpark',
    'BigQuery',
    'GCP',
    'python-pptx',
    'Portfolio Analytics (XIRR)',
    'Structured Generation'
  ],
  collaborationScope: [
    {
      number: '01',
      title: 'Full-Time AI/ML & Data Roles',
      serviceType: 'Full-Time Engineering',
      text: 'Open to full-time AI/ML and Data & AI engineering roles in Hyderabad, India (or relocation / remote) spanning retrieval, LLM evaluation, and Python/PySpark/BigQuery pipelines.'
    },
    {
      number: '02',
      title: 'Freelance RAG & LLM Evaluation',
      serviceType: 'Freelance AI/ML Engineering',
      text: 'Hybrid dense/sparse retrieval pipelines, reranking trade-off benchmarks (Recall@k, MRR, token budgets), and evidence-grounded LLM applications.'
    },
    {
      number: '03',
      title: 'Freelance MCP & Python Automation',
      serviceType: 'Freelance Automation & Tooling',
      text: 'Typed Model Context Protocol (MCP) servers with two-phase prepare/commit approval gates, libclang/CMake static analysis, schema-validated python-pptx decks, and deterministic analytics.'
    }
  ]
} as const;

export const proofStrip = [
  { label: 'Professional experience', value: '3+ years' },
  { label: 'Current role', value: 'AI/ML Engineer' },
  { label: 'Foundation', value: 'CSE · AI/ML' },
  { label: 'Current direction', value: 'AI × systems' }
] as const;

export const analytics = {
  /**
   * Cookieless, zero-PII analytics endpoints supplied via public env vars at build time.
   * Leave unset in local/preview builds; no personal tokens are hardcoded in source.
   */
  goatcounterEndpoint: (import.meta.env.PUBLIC_ANALYTICS_GOATCOUNTER_ENDPOINT ?? '').trim(),
  cloudflareBeaconToken: (import.meta.env.PUBLIC_ANALYTICS_CF_TOKEN ?? '').trim()
} as const;
