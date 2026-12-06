import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  SkillGroupDual,
} from '../types/portfolio';

export const PROFILE: ProfileInfo = {
  name: 'Chakshu Shetty',
  initials: 'CS',
  headline: 'Product Management · Forward Deployed Engineer',
  tagline: 'Aspiring Product Manager | Marketing | Strategy | AI-Driven Products',
  location: 'Nagpur, Maharashtra, India',
  email: 'chakshu.shetty16@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chakshu-shetty',
  linkedinHandle: 'linkedin.com/in/chakshu-shetty',
  github: 'https://github.com/chakshushetty16',
  githubHandle: 'github.com/chakshushetty16',
  resumePath: '/Chakshu_Shetty.pdf',
  availability: "B.Tech CSE (AI & ML) '28 · IIIT Nagpur",
  summary:
    'Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at IIIT Nagpur, bridging user research, product strategy, growth marketing, and AI-driven product builds.',
  extendedBio: [
    'I am pursuing a B.Tech in Computer Science and Engineering (Specialization: AI & Machine Learning) at the Indian Institute of Information Technology (IIIT), Nagpur (Aug 2024 – Jul 2028). My work focuses on identifying real user pain points, translating qualitative and quantitative insights into prioritized product scopes, and collaborating across engineering and marketing to drive measurable adoption.',
    'Across internships, campus leadership, and national competitions, I have transitioned cold outreach workflows to AI-automated pipelines as a Marketing and Strategy Intern at 3D Graphy, conducted 25+ campus coding contests generating 3,000+ total participations as a HackerRank Campus Ambassador, led marketing for E-Summit 2026 reaching 3,500+ participants across India, and earned national podium finishes in AI hackathons and product case competitions.',
  ],
  careerDirections: [
    {
      title: 'Product Management & Strategy',
      description:
        'User discovery, competitive benchmarking, persona modeling, MoSCoW MVP prioritization, and phased product roadmaps validated through primary research.',
    },
    {
      title: 'AI-Driven Product Engineering',
      description:
        'Building applied NLP and LLM tools using Python, Django, React, REST APIs, and SQL/MySQL, paired with automation workflows in n8n and Make.com.',
    },
    {
      title: 'Growth, Marketing & Community Scale',
      description:
        'Multi-channel campaign strategy, lead qualification workflows, strategic partnerships, and elected student placement coordination at IIIT Nagpur.',
    },
  ],
  highlights: [
    {
      value: '3D Graphy',
      label: 'Marketing and Strategy Intern',
      source: 'AI-Automated Outreach & Lead Qualification · Aug – Oct 2026',
      featured: true,
    },
    {
      value: '3,500+',
      label: 'E-Summit 2026 Participants',
      source: 'Marketing Lead · IIIT Nagpur',
    },
    {
      value: '3,000+',
      label: 'Campus Contest Participations',
      source: '25+ Contests · HackerRank Campus Ambassador',
    },
    {
      value: '2nd · 9th',
      label: 'Agentica 2.0 Hackathon',
      source: '2nd in Problem Statement · 9th Overall (1,500+ Participants, 75 Finalists)',
    },
    {
      value: '3rd / 500+',
      label: 'Product Verse 2026',
      source: 'PRODCON, MANIT Bhopal',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-2-prodcon',
    slug: 'campus-2-prodcon',
    title: 'Campus 2.0 – Product Strategy Case Study',
    subtitle: 'Intent-Based Campus Collaboration Platform · Team MetricMinds',
    category: 'Product Strategy',
    context: 'Product Verse 2026 · PRODCON, MANIT Bhopal',
    summary:
      'Comprehensive product discovery and strategy case study solving the intent–people mismatch on college campuses. Grounded in 34 primary student interviews, 6 competitor benchmarks, 6 prototype user journeys, MoSCoW MVP scoping, and a 3-phase implementation roadmap.',
    technologies: [
      'Product Strategy',
      'User Research',
      'Competitive Analysis',
      'MVP Prioritization',
      'Roadmapping',
    ],
    contributions: [
      'Conducted primary user research with 34 students and analyzed 6 competitors (Sparq, QWAD, UniNest, CampusLink, Offcampuz, dip) to uncover the intent–people mismatch.',
      'Validated product demand: 64.7% (22 of 34) expressed definite interest and 17.6% (6 of 34) expressed probable interest.',
      'Defined product strategy, Explorer & Initiator personas, user journeys, MoSCoW MVP scope, and a 3-phase roadmap for an intent-based campus collaboration platform.',
    ],
    metrics: ['3rd Place (500+ Applicants)', '34 Student Responses', '6 Competitors Analyzed', '64.7% Definite Interest'],
    routePath: '/projects/campus-2-prodcon',
    repoStatusNote: 'Product Strategy Case Study & Prototype Deck (source PDF documented locally).',
  },
  {
    id: 'bugsage',
    slug: 'bugsage',
    title: 'BUGSage – AI Test Case Generator',
    subtitle: 'NLP & LLM User Sentiment & Feedback Summarization Platform',
    category: 'AI & Full-Stack',
    context: 'Full-Stack AI Product Build',
    summary:
      'Built an NLP and LLM-powered web platform designed to ingest thousands of scattered user comments and feedback entries and distill them into structured summaries of user emotions, recurring concerns, and key pain points.',
    technologies: ['Python', 'Django', 'React', 'NLP', 'LLMs', 'REST APIs'],
    contributions: [
      'Addressed the challenge of understanding collective user sentiment across thousands of scattered comments and feedback entries.',
      'Built a full-stack platform combining Django, React, NLP, and LLMs to summarize user emotions, recurring concerns, and key pain points for faster feedback analysis.',
    ],
    metrics: ['Python + Django Backend', 'React Frontend', 'NLP & LLM Summarization'],
    repoStatusNote: 'Public GitHub repository and live deployment URL are not listed in the source resume.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '3d-graphy',
    role: 'Marketing and Strategy Intern',
    organization: '3D Graphy',
    period: 'Aug 2026 – Oct 2026',
    category: 'Internship',
    bullets: [
      'Spearheaded the transition from manual cold calling to AI-powered automated outreach, streamlining lead engagement and optimizing the sales workflow.',
      'Designed an automated lead qualification process, routing interested prospects to sales associates for personalized follow-up calls.',
      'Contributed to marketing strategy, campaign planning, and business outreach initiatives to improve operational efficiency.',
    ],
    tags: ['AI Outreach', 'Lead Qualification', 'Marketing Strategy', 'Workflow Automation'],
  },
  {
    id: 'hackerrank',
    role: 'HackerRank Campus Ambassador',
    organization: 'HackerRank',
    period: 'Dec 2025 – Present',
    category: 'Ambassador',
    bullets: [
      'Conducted campus research to identify students’ coding interests, learning needs, and engagement gaps, leveraging insights to drive HackerRank awareness and platform adoption.',
      'Conducted 25+ campus coding contests tailored to identified student requirements, generating 3,000+ total participations within the campus.',
    ],
    tags: ['Campus Research', 'Program Management', '25+ Campus Contests', '3,000+ Participations'],
  },
  {
    id: 'e-summit-2026',
    role: 'Marketing Lead – E-Summit 2026',
    organization: 'Indian Institute of Information Technology, Nagpur',
    period: 'Dec 2025 – Jan 2026',
    category: 'Leadership',
    location: 'Nagpur, India',
    bullets: [
      'Led the marketing team, driving multi-channel promotional campaigns, strategic outreach, and partnerships to maximize event reach and engagement.',
      'Led marketing efforts that engaged 3,500+ participants from across India, driving nationwide event visibility and participation.',
    ],
    tags: ['Multi-channel Campaigns', 'Strategic Partnerships', '3,500+ Participants', 'Team Leadership'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'iiit-nagpur',
    institution: 'Indian Institute of Information Technology (IIIT), Nagpur',
    degree: 'B.Tech in Computer Science and Engineering (Specialization: AI & Machine Learning)',
    period: 'Aug 2024 – Jul 2028',
    location: 'Nagpur, India',
    details: [
      'Core focus in Computer Science, Artificial Intelligence, and Machine Learning.',
      'Secretary, Training & Placement Affair (Elected), IIIT Nagpur.',
    ],
  },
  {
    id: 'sri-chaitanya',
    institution: 'Sri Chaitanya Junior Kalasala',
    degree: 'Higher Secondary Education',
    period: '2022 – 2024',
    details: ['Score: 93.3%', 'JEE Main: 97.6 Percentile'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ms-ai-pm',
    title: 'Microsoft AI Product Management',
    issuer: 'Coursera',
    details: 'Certification covering AI product strategy, lifecycle management, and user-centered AI product design.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'agentica-2',
    title: '2nd in Problem Statement · 9th Overall – Agentica 2.0',
    organization: 'IIIT Sri City · 60-Hour Hackathon',
    scale: '1,500+ Participants · 75 Finalists',
    summary:
      'Placed 2nd in the problem statement track and 9th overall out of 1,500+ participants and 75 finalists.',
  },
  {
    id: 'product-verse-2026',
    title: '3rd Place – Product Verse 2026',
    organization: 'PRODCON, MANIT Bhopal',
    scale: 'Among 500+ Applicants',
    summary: 'National podium finish for Campus 2.0 – Product Strategy Case Study (Team MetricMinds).',
  },
  {
    id: 'tnp-sec',
    title: 'Secretary, Training & Placement Affair (Elected)',
    organization: 'IIIT Nagpur',
    summary: 'Elected student representative supporting campus placement operations and external outreach.',
  },
];

/**
 * Verified skills strictly organized into Tech vs. Non-Tech groups.
 * No domain fragmentation and zero unverified claims.
 */
export const SKILL_GROUPS_DUAL: SkillGroupDual[] = [
  {
    id: 'tech',
    title: 'Tech Skills',
    subtitle: 'Verified programming languages, frameworks, AI/ML, databases, analytics & automation tools',
    skills: [
      { name: 'Python', evidence: 'Resume' },
      { name: 'JavaScript', evidence: 'Resume' },
      { name: 'React', evidence: 'BUGSage Project' },
      { name: 'Django', evidence: 'BUGSage Project' },
      { name: 'SQL', evidence: 'Resume' },
      { name: 'MySQL', evidence: 'Resume' },
      { name: 'NLP', evidence: 'Resume' },
      { name: 'LLMs', evidence: 'Resume' },
      { name: 'AI/ML Fundamentals', evidence: 'Resume' },
      { name: 'REST APIs', evidence: 'Resume' },
      { name: 'Power BI', evidence: 'Resume' },
      { name: 'Excel', evidence: 'Resume' },
      { name: 'JIRA', evidence: 'Resume' },
      { name: 'n8n', evidence: 'Resume' },
      { name: 'Make.com', evidence: 'Resume' },
      { name: 'Lovable', evidence: 'Resume' },
    ],
  },
  {
    id: 'non-tech',
    title: 'Non-Tech Skills',
    subtitle: 'Verified product strategy, user research, growth marketing & leadership capabilities',
    skills: [
      { name: 'Product Strategy', evidence: 'Resume' },
      { name: 'User Research', evidence: 'Campus 2.0 Case Study' },
      { name: 'Competitive Analysis', evidence: 'Campus 2.0 Case Study' },
      { name: 'Marketing', evidence: 'Resume' },
      { name: 'Stakeholder Management', evidence: 'Resume' },
      { name: 'Strategic Outreach', evidence: 'Resume' },
      { name: 'Cross-functional Collaboration', evidence: 'Resume' },
    ],
  },
];
