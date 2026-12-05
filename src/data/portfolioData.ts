import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  VerifiedSkillCategory,
} from '../types/portfolio';

export const PROFILE: ProfileInfo = {
  name: 'Chakshu Shetty',
  initials: 'CS',
  headline: 'AI & ML Engineer · Aspiring Product Manager',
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
    'Across internships, campus leadership, and national competitions, I have transitioned cold outreach workflows to AI-automated pipelines at 3D Graphy, organized 25+ coding contests generating 3,000+ participations as a HackerRank Campus Ambassador, led marketing for E-Summit 2026 attracting 3,500+ attendees across India, and earned national podium finishes in AI hackathons and product case competitions.',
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
    { value: '3,500+', label: 'E-Summit 2026 Attendees', source: 'IIIT Nagpur Marketing Lead' },
    { value: '3,000+', label: 'Contest Participations', source: '25+ HackerRank Campus Contests' },
    { value: '2nd / 70', label: 'Agentica 2.0 Hackathon', source: '60-Hour Hackathon, IIIT Sri City' },
    { value: '3rd / 500+', label: 'Product Verse 2026', source: 'PRODCON, MANIT Bhopal' },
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
    role: 'Marketing and Strategist Intern',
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
      'Organized 25+ student-centric coding contests tailored to identified requirements, generating 3,000+ cumulative participations.',
    ],
    tags: ['Campus Research', 'Program Management', '25+ Contests', '3,000+ Participations'],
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
      'Contributed to attracting 3,500+ attendees from across India, driving nationwide event visibility and participation.',
    ],
    tags: ['Multi-channel Campaigns', 'Strategic Partnerships', '3,500+ Attendees', 'Team Leadership'],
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
      'Elected Secretary, Training and Placement Affairs, IIIT Nagpur.',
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
    title: '2nd Place – Agentica 2.0, 60-Hour Hackathon',
    organization: 'IIIT Sri City',
    scale: 'Among 70 Finalists',
    summary: 'Secured runner-up position in a 60-hour intensive hackathon.',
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
    title: '(Elected) Secretary, Training and Placement Affairs',
    organization: 'IIIT Nagpur',
    summary: 'Elected student representative supporting campus placement operations and external outreach.',
  },
];

export const VERIFIED_SKILL_CATEGORIES: VerifiedSkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    provenance: 'Verified in Resume & BUGSage',
    skills: [
      { name: 'Python', evidence: 'Resume' },
      { name: 'JavaScript', evidence: 'Resume' },
      { name: 'SQL', evidence: 'Resume' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    provenance: 'Verified in BUGSage Project',
    skills: [
      { name: 'React', evidence: 'BUGSage Project' },
      { name: 'JavaScript', evidence: 'Resume' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    provenance: 'Verified in Resume & BUGSage',
    skills: [
      { name: 'Django', evidence: 'BUGSage Project' },
      { name: 'REST APIs', evidence: 'Resume' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    provenance: 'Verified in Resume',
    skills: [
      { name: 'MySQL', evidence: 'Resume' },
      { name: 'SQL', evidence: 'Resume' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    provenance: 'Verified in Resume & Degree Specialization',
    skills: [
      { name: 'NLP', evidence: 'Resume' },
      { name: 'LLMs', evidence: 'Resume' },
      { name: 'AI/ML Fundamentals', evidence: 'Resume' },
    ],
  },
  {
    id: 'product-tools',
    title: 'Analytics, Automation & PM Tools',
    provenance: 'Verified in Resume & Case Study',
    skills: [
      { name: 'JIRA', evidence: 'Resume' },
      { name: 'Excel', evidence: 'Resume' },
      { name: 'Power BI', evidence: 'Resume' },
      { name: 'Lovable', evidence: 'Resume' },
      { name: 'n8n', evidence: 'Resume' },
      { name: 'Make.com', evidence: 'Resume' },
    ],
  },
  {
    id: 'product-strategy',
    title: 'Product Strategy & Leadership',
    provenance: 'Verified in Resume & Campus 2.0 Case Study',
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
  {
    id: 'cloud-devops-testing',
    title: 'Cloud, DevOps, Testing & 3D WebGL',
    provenance: 'Honest Disclosure',
    skills: [],
    emptyNote:
      'No cloud infrastructure, container DevOps, automated testing frameworks, or 3D/WebGL engineering tools are claimed on the source resume or Campus 2.0 case study. See the Technology Landscape Roadmap below for recommended next-step skills.',
  },
];
