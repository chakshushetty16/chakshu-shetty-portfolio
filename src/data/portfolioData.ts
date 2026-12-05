import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE: ProfileInfo = {
  name: 'Chakshu Shetty',
  initials: 'CS',
  title: 'Aspiring Product Manager & AI Product Builder',
  tagline: 'Aspiring Product Manager | Marketing | Strategy | AI-Driven Products',
  location: 'Nagpur, Maharashtra, India',
  email: 'chakshu.shetty16@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chakshu-shetty',
  linkedinHandle: 'linkedin.com/in/chakshu-shetty',
  github: 'https://github.com/chakshushetty16',
  githubHandle: 'github.com/chakshushetty16',
  resumePath: '/Chakshu_Shetty.pdf',
  availabilityLabel: "B.Tech CSE (AI & ML) '28 · IIIT Nagpur",
  summary:
    'Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at IIIT Nagpur, bridging user research, product strategy, growth marketing, and AI-driven product execution.',
  aboutParagraphs: [
    'I am a Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at the Indian Institute of Information Technology (IIIT), Nagpur (2024–2028), with a strong focus on Product Management, Product Strategy, and AI-driven products.',
    'My work sits at the intersection of user empathy, business strategy, and technical depth—from designing automated AI outreach and lead qualification workflows at 3D Graphy to leading nationwide marketing campaigns for E-Summit 2026 and organizing 25+ coding contests as a HackerRank Campus Ambassador.',
  ],
  focusPillars: [
    {
      title: 'Product Strategy & User Research',
      description:
        'Translating qualitative user interviews, competitive benchmarking, and quantitative insights into prioritized MVPs, user journeys, and multi-phase product roadmaps.',
    },
    {
      title: 'AI & Technical Fluency',
      description:
        'Grounded in Python, React, Django, SQL, NLP, LLMs, and workflow automation (n8n, Make.com) to collaborate effectively with engineering teams and ship AI-enabled tools.',
    },
    {
      title: 'Growth, Marketing & Leadership',
      description:
        'Driving measurable adoption and community scale across multi-channel campaigns, campus ecosystems, and elected student placement leadership at IIIT Nagpur.',
    },
  ],
  metrics: [
    {
      value: '3,500+',
      label: 'E-Summit Attendees',
      context: 'Pan-India reach as Marketing Lead',
    },
    {
      value: '3,000+',
      label: 'Contest Participations',
      context: 'Across 25+ HackerRank campus contests',
    },
    {
      value: '2nd',
      label: 'Agentica 2.0 Hackathon',
      context: 'IIIT Sri City · Among 70 finalists',
    },
    {
      value: '3rd',
      label: 'Product Verse 2026',
      context: 'PRODCON, MANIT Bhopal · 500+ applicants',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '3d-graphy',
    role: 'Marketing and Strategist Intern',
    organization: '3D Graphy',
    period: 'Aug 2026 – Oct 2026',
    type: 'Internship',
    bullets: [
      'Spearheaded the transition from manual cold calling to AI-powered automated outreach, streamlining lead engagement and optimizing the sales workflow.',
      'Designed an automated lead qualification process, routing interested prospects to sales associates for personalized follow-up calls.',
      'Contributed to marketing strategy, campaign planning, and business outreach initiatives to improve operational efficiency.',
    ],
    tags: ['AI Outreach', 'Lead Qualification', 'Marketing Strategy', 'Workflow Automation'],
  },
  {
    id: 'hackerrank-ambassador',
    role: 'HackerRank Campus Ambassador',
    organization: 'HackerRank',
    period: 'Dec 2025 – Present',
    type: 'Campus Leadership',
    bullets: [
      'Conducted campus research to identify students’ coding interests, learning needs, and engagement gaps, leveraging insights to drive HackerRank awareness and platform adoption.',
      'Organized 25+ student-centric coding contests tailored to identified requirements, generating 3,000+ cumulative participations.',
    ],
    tags: ['User Research', 'Community Growth', 'Program Management', 'Platform Adoption'],
  },
  {
    id: 'esummit-2026',
    role: 'Marketing Lead – E-Summit 2026',
    organization: 'Indian Institute of Information Technology, Nagpur',
    period: 'Dec 2025 – Jan 2026',
    type: 'Leadership',
    location: 'Nagpur, India',
    bullets: [
      'Led the marketing team, driving multi-channel promotional campaigns, strategic outreach, and partnerships to maximize event reach and engagement.',
      'Contributed to attracting 3,500+ attendees from across India, driving nationwide event visibility and participation.',
    ],
    tags: ['Multi-channel Campaigns', 'Strategic Partnerships', 'Team Leadership', 'Growth'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-2-0',
    title: 'Campus 2.0 – Product Strategy Case Study',
    subtitle: 'Intent-Based Campus Collaboration Platform',
    category: 'Product Strategy',
    context: 'Product Verse 2026 · PRODCON, MANIT Bhopal',
    summary:
      'A comprehensive product strategy and discovery case study addressing the intent–people mismatch in campus collaboration, validated through primary user research and competitive benchmarking.',
    technologies: ['Product Strategy', 'User Research', 'Competitive Analysis', 'MVP Scoping', 'Roadmapping'],
    contributions: [
      'Conducted primary user research with 34 students and analyzed 6 competitors to uncover the intent–people mismatch in campus collaboration.',
      'Validated market demand with 64.7% of surveyed students expressing strong interest in the proposed solution.',
      'Defined end-to-end product strategy, user personas, core user journeys, MVP scope, feature prioritization, and a 3-phase product roadmap.',
    ],
    highlights: ['34 Students Surveyed', '6 Competitors Analyzed', '64.7% Strong Interest', '3rd Place · 500+ Applicants'],
  },
  {
    id: 'bugsage',
    title: 'BUGSage – AI Test Case Generator',
    subtitle: 'AI-Powered Feedback & Sentiment Summarization Platform',
    category: 'AI & Engineering',
    context: 'Full-Stack AI Product Build',
    summary:
      'Built an NLP and LLM-driven platform designed to transform thousands of scattered user comments and feedback entries into structured summaries of user emotions, recurring concerns, and key pain points.',
    technologies: ['Python', 'Django', 'React', 'NLP', 'LLMs'],
    contributions: [
      'Addressed the challenge of understanding collective user sentiment across thousands of scattered comments and feedback entries.',
      'Built a full-stack web platform using Django, React, and NLP/LLM pipelines that summarizes user emotions, recurring concerns, and key pain points to simplify feedback analysis.',
    ],
    highlights: ['Python & Django Backend', 'React Frontend', 'NLP & LLM Summarization'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    description: 'Core languages for scripting, web development, and data querying.',
    items: ['Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'frameworks',
    category: 'Frameworks & Libraries',
    description: 'Full-stack technologies for building responsive interfaces and APIs.',
    items: ['React', 'Django'],
  },
  {
    id: 'ai-apis',
    category: 'AI / ML & APIs',
    description: 'Applied artificial intelligence concepts and backend integration.',
    items: ['NLP', 'LLMs', 'AI/ML Fundamentals', 'REST APIs'],
  },
  {
    id: 'databases',
    category: 'Databases',
    description: 'Relational data modeling and structured querying.',
    items: ['MySQL'],
  },
  {
    id: 'tools-automation',
    category: 'Product, Analytics & Automation',
    description: 'Tools for sprint tracking, BI reporting, rapid prototyping, and workflow automation.',
    items: ['JIRA', 'Excel', 'Power BI', 'Lovable', 'n8n', 'Make.com'],
  },
  {
    id: 'product-business',
    category: 'Product & Business Strategy',
    description: 'Cross-functional product discovery, positioning, and execution skills.',
    items: [
      'Product Strategy',
      'User Research',
      'Competitive Analysis',
      'Marketing',
      'Stakeholder Management',
      'Strategic Outreach',
      'Cross-functional Collaboration',
    ],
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
      'Specializing in Artificial Intelligence & Machine Learning.',
      'Elected Secretary, Training and Placement Affairs, IIIT Nagpur.',
    ],
  },
  {
    id: 'sri-chaitanya',
    institution: 'Sri Chaitanya Junior Kalasala',
    degree: 'Higher Secondary Education',
    period: '2022 – 2024',
    details: ['Higher Secondary Score: 93.3%', 'JEE Main: 97.6 Percentile'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'microsoft-ai-pm',
    title: 'Microsoft AI Product Management',
    issuer: 'Coursera',
    focus: 'AI product lifecycle, user-centered problem framing, and product strategy for AI-powered solutions.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'agentica-2',
    title: '2nd Place – Agentica 2.0, 60-Hour Hackathon',
    organization: 'IIIT Sri City',
    recognition: 'Runner-up in a 60-hour intensive AI hackathon',
    scale: 'Among 70 Finalists',
  },
  {
    id: 'product-verse-2026',
    title: '3rd Place – Product Verse 2026',
    organization: 'PRODCON, MANIT Bhopal',
    recognition: 'National product strategy case study podium finish',
    scale: 'Among 500+ Applicants',
  },
  {
    id: 'tnp-secretary',
    title: '(Elected) Secretary, Training and Placement Affairs',
    organization: 'IIIT Nagpur',
    recognition: 'Elected student representative coordinating placement affairs and recruiter engagement',
  },
];
