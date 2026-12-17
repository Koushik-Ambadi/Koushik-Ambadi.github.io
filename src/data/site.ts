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
    'I am an AI/ML Engineer based in Hyderabad, working across retrieval, LLM applications, engineering automation, data pipelines, and evaluation. I began at Incedo in October 2023, moving from an internship into a full-time Data & AI Engineer role, and joined Navtech Electronics as an AI/ML Engineer in July 2025. Across professional and personal projects, I gravitate toward systems that make source authority, limitations, and failure visible: retrieval pipelines with grounded evaluation, developer tools built on structural evidence, bounded agent workflows, and deterministic analytics. I am especially interested in the intersection of finance and AI, and in applications that replace repetitive clerical work with reviewable, history-aware decisions.',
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
      title: 'AI/ML Engineer',
      description:
        'Applied AI and engineering automation spanning retrieval, code intelligence, variable naming, LLM evaluation and fine-tuning experiments, document generation, local-model assessment, and a computer-vision proof of concept. Also contributed to company-wide AI adoption and usage evaluation. Employer attribution is owner-supplied; proprietary implementation and adoption details remain private.'
    },
    {
      period: 'Oct 2023 — Jul 2025',
      organization: 'Incedo · Hyderabad',
      title: 'Data & AI Engineer',
      description:
        'Joined as an intern and moved to full-time in January 2024. Worked across PySpark validation and cleaning, GCP and BigQuery data workflows, analytics-ready datasets, predictive network maintenance, and a Teradata-to-BigQuery migration proof of concept. Client identity, production scale, and unsourced impact are intentionally excluded.'
    },
    {
      period: '2019 — 2023',
      organization: 'SRM University AP',
      title: 'B.Tech · Computer Science and Engineering, AI/ML specialization',
      description:
        'Studied core computer science and AI subjects including databases, operating systems, theory of computation, computer networks, soft computing, machine learning, and artificial intelligence.'
    }
  ],
  certifications: ['Databricks Certified Data Engineer Associate', 'AWS Certified Cloud Practitioner'],
  desiredWork:
    'Applied AI roles where retrieval, automation, data, and software engineering meet—especially systems that reduce repeated manual work, improve monitoring, and support evidence-backed decisions.'
} as const;

export const proofStrip = [
  { label: 'Professional experience', value: '3+ years' },
  { label: 'Current role', value: 'AI/ML Engineer' },
  { label: 'Foundation', value: 'CSE · AI/ML' },
  { label: 'Current direction', value: 'AI × systems' }
] as const;
