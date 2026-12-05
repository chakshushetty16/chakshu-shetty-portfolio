export interface EcosystemGroup {
  id: string;
  tierTitle: string;
  badge: string;
  statusType: 'verified' | 'recommended';
  description: string;
  categories: {
    domain: string;
    items: string[];
  }[];
}

export const TECH_ECOSYSTEM_REPORT: EcosystemGroup[] = [
  {
    id: 'resume-verified',
    tierTitle: '1. Technologies Demonstrated in Resume',
    badge: 'Verified on Resume',
    statusType: 'verified',
    description:
      'Explicitly listed under Technical Knowledge, Tools & Platforms, and Education in Chakshu_Shetty.pdf.',
    categories: [
      { domain: 'Programming & Querying', items: ['Python', 'JavaScript', 'SQL'] },
      { domain: 'Databases', items: ['MySQL'] },
      { domain: 'AI / ML & APIs', items: ['NLP', 'LLMs', 'AI/ML Fundamentals', 'REST APIs'] },
      { domain: 'Analytics, PM & Automation', items: ['JIRA', 'Excel', 'Power BI', 'Lovable', 'n8n', 'Make.com'] },
    ],
  },
  {
    id: 'project-verified',
    tierTitle: '2. Technologies Demonstrated Through Projects',
    badge: 'Verified in BUGSage',
    statusType: 'verified',
    description:
      'Used in building BUGSage – AI Test Case Generator (feedback & sentiment summarization platform).',
    categories: [
      { domain: 'Full-Stack Web', items: ['React', 'Django', 'Python'] },
      { domain: 'Applied AI Pipeline', items: ['NLP', 'LLMs'] },
    ],
  },
  {
    id: 'case-study-mentioned',
    tierTitle: '3. Technologies & Integrations Mentioned in Campus 2.0 Case Study',
    badge: 'Documented in Case Study',
    statusType: 'verified',
    description:
      'Product integrations and platform capabilities specified across MVP and Roadmap slides (no backend code stack claimed).',
    categories: [
      {
        domain: 'Product & Ecosystem Integrations',
        items: [
          'College Email OTP Authentication',
          'LinkedIn Profile Import API (Post-MVP)',
          'Real-time Direct & Group Messaging',
          'AI-Powered Matching Engine (Phase 3)',
          'Calendar & Event Integrations (Phase 3)',
        ],
      },
    ],
  },
  {
    id: 'recommended-learning',
    tierTitle: '4. Related Technologies Worth Learning (Next-Step Roadmap)',
    badge: 'Recommended — Not Claimed as Current Skills',
    statusType: 'recommended',
    description:
      'High-leverage engineering and product analytics technologies that pair naturally with Chakshu’s Python, React, Django, SQL, and AI PM background for global software engineering and technical PM roles.',
    categories: [
      { domain: 'Languages & Frontend', items: ['TypeScript', 'HTML5 / CSS3', 'Tailwind CSS', 'Next.js'] },
      { domain: 'Backend & Data', items: ['FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Git & GitHub Actions'] },
      { domain: 'Testing & Product Analytics', items: ['Pytest', 'Playwright', 'Postman', 'Mixpanel / PostHog', 'A/B Testing'] },
    ],
  },
  {
    id: 'emerging-tech',
    tierTitle: '5. Emerging Technologies Relevant to AI Product & Engineering',
    badge: 'Future Horizon — Not Claimed as Current Skills',
    statusType: 'recommended',
    description:
      'Fast-growing ecosystems aligned with AI-driven products, agentic workflows, and interactive creative web engineering.',
    categories: [
      {
        domain: 'Applied AI & Agentic Systems',
        items: ['RAG (Retrieval-Augmented Generation)', 'Vector Databases (pgvector / Pinecone)', 'LangChain / LangGraph', 'LLM Evaluation & Guardrails'],
      },
      {
        domain: 'Creative & Interactive Web',
        items: ['Three.js / WebGL', 'React Three Fiber', 'GSAP Motion Systems'],
      },
    ],
  },
];
