export interface SurveyQuestion {
  id: string;
  question: string;
  sampleSize: number;
  responses: {
    label: string;
    percentage: number;
    count: number;
    accentColor: string;
  }[];
}

export interface CompetitorEntry {
  rank: number;
  name: string;
  threatLevel: string;
  whyDangerous: string;
  whereCampusWins: string;
}

export interface PersonaProfile {
  id: string;
  name: string;
  typicalUser: string;
  mindset: string;
  needs: string[];
  painPoints: string[];
}

export interface PrototypeScreen {
  id: string;
  step: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface RoadmapPhase {
  phase: string;
  timeline: string;
  focusArea: string;
  deliverables: string[];
}

export const CAMPUS_CASE_STUDY = {
  title: 'Campus 2.0',
  subtitle: 'Find Your People, Share Your Voice',
  competition: 'Product Verse 2026 · PRODCON, MANIT Bhopal',
  teamName: 'Team MetricMinds',
  teamMembers: ['Chakshu Shetty', 'Naresh Bilavath', 'Divvyansh Jain', 'Prince Raj'],
  award: '3rd Place among 500+ Applicants',
  coreStatement: 'The problem isn’t finding people. It’s finding the right people.',
  coreProblem: 'Intent–People Mismatch',
  problemOverview:
    'Students constantly seek collaborators for hackathons, competitions, sports, side projects, research, clubs, and hobbies. While thousands of potential collaborators already exist on the same campus, discovering the right people remains fragmented and largely dependent on chance.',
  coreLoop: ['Intent', 'Discover', 'Match', 'Connect'],
  positioningQuote: 'Current platforms optimize communication. Campus 2.0 optimizes collaboration.',
  visionStatement:
    'To build the operating system for campus collaboration, where every student can seamlessly discover compatible people, form meaningful groups, and transform ideas into real-world experiences.',
  visionTagline: 'No more “I wanted to, but I couldn’t find anyone.”',

  existingChannels: [
    { channel: 'WhatsApp Groups', limitation: 'Information overload, posts get buried' },
    { channel: 'Instagram Stories', limitation: 'Short visibility, limited reach' },
    { channel: 'Club Communities', limitation: 'Restricted to existing members' },
    { channel: 'Personal Network', limitation: 'Limited to known circles' },
    { channel: 'Word of Mouth', limitation: 'Slow and unreliable' },
  ],

  surveyQuestions: [
    {
      id: 'q1',
      question: 'Q1. What are you most likely to need someone for on campus?',
      sampleSize: 34,
      responses: [
        { label: 'Hackathon / Competition', percentage: 52.9, count: 18, accentColor: '#3b82f6' },
        { label: 'Sports / Fitness', percentage: 32.4, count: 11, accentColor: '#ef4444' },
        { label: 'Project / Academic work', percentage: 8.8, count: 3, accentColor: '#f59e0b' },
        { label: 'Music / Creative activities', percentage: 5.9, count: 2, accentColor: '#10b981' },
      ],
    },
    {
      id: 'q2',
      question: 'Q2. If you need someone, how do you currently find them?',
      sampleSize: 34,
      responses: [
        { label: 'Friends / Personal contacts', percentage: 55.9, count: 19, accentColor: '#3b82f6' },
        { label: 'WhatsApp groups', percentage: 32.4, count: 11, accentColor: '#ef4444' },
        { label: 'College clubs', percentage: 11.8, count: 4, accentColor: '#f59e0b' },
      ],
    },
    {
      id: 'q3',
      question: 'Q3. What is the biggest problem with finding the right person?',
      sampleSize: 34,
      responses: [
        { label: 'Don’t know who has the required skills', percentage: 47.1, count: 16, accentColor: '#f59e0b' },
        { label: 'Don’t know who is available at that time', percentage: 26.5, count: 9, accentColor: '#3b82f6' },
        { label: 'Don’t know who is interested', percentage: 26.5, count: 9, accentColor: '#ef4444' },
      ],
    },
    {
      id: 'q4',
      question:
        'Q4. If an app could automatically notify relevant students when someone needs a partner/team member, would you use it?',
      sampleSize: 34,
      responses: [
        { label: 'Definitely', percentage: 64.7, count: 22, accentColor: '#22d3ee' },
        { label: 'Probably', percentage: 17.6, count: 6, accentColor: '#ef4444' },
        { label: 'Maybe', percentage: 11.8, count: 4, accentColor: '#f59e0b' },
        { label: 'Probably not', percentage: 5.9, count: 2, accentColor: '#10b981' },
      ],
    },
  ] satisfies SurveyQuestion[],

  competitors: [
    {
      rank: 1,
      name: 'Sparq',
      threatLevel: 'Very High',
      whyDangerous:
        'Broad campus-only social network with verified college email, profiles, peer discovery, study matching, groups, stories, communities, events, and gamification.',
      whereCampusWins:
        'Social super-app positioning; does not visibly center real-time, time/location-specific activity matching and offline completion.',
    },
    {
      rank: 2,
      name: 'QWAD',
      threatLevel: 'Very High (Tech Users)',
      whyDangerous:
        'Finds hackathon teammates by skills, campus, and availability; includes events, profiles, requests, messaging, and proof of work.',
      whereCampusWins:
        'Narrow builder/technical positioning; weak fit for sports, music, running, casual hobbies, and broad same-campus activity.',
    },
    {
      rank: 3,
      name: 'UniNest',
      threatLevel: 'High (Study / Social)',
      whyDangerous:
        'University verification, timetable sync, mutual free time, study groups, campus map/check-ins, and chat solve much student coordination.',
      whereCampusWins:
        'Mostly study/friend coordination with location privacy complexity; no generic activity marketplace for every hobby or goal.',
    },
    {
      rank: 4,
      name: 'CampusLink (Community-Request)',
      threatLevel: 'High Conceptually',
      whyDangerous:
        'Requests, location-aware discovery, profiles, messaging, and real-time activity feed match the core Campus 2.0 pattern.',
      whereCampusWins:
        'Mostly academic help, group projects, and campus navigation; not proven as a dense, broad-based campus activity product.',
    },
    {
      rank: 5,
      name: 'Offcampuz',
      threatLevel: 'Medium-High',
      whyDangerous: 'Verified Indian college feed, polls, and events in one place with local-market relevance.',
      whereCampusWins:
        'Feed-and-event model rather than compatibility matching or group formation around an immediate activity.',
    },
    {
      rank: 6,
      name: 'dip',
      threatLevel: 'Medium-High',
      whyDangerous:
        'Indian college social network with campus feed, “Potentials,” direct messages, personality profiles, and existing traction.',
      whereCampusWins:
        'Discovery revolves around “vibe,” confessions, and social connection rather than goal/time/location-based collaboration.',
    },
  ] satisfies CompetitorEntry[],

  userNeedGaps: [
    { need: 'Find compatible people', gap: 'No unified discovery platform' },
    { need: 'Verify skills & interests', gap: 'Limited profile context' },
    { need: 'Know who is available now', gap: 'No real-time intent matching' },
    { need: 'Form groups quickly', gap: 'Manual coordination across apps' },
    { need: 'Execute activities offline', gap: 'Existing apps stop at communication' },
  ],

  personas: [
    {
      id: 'explorer',
      name: 'Persona 1 — The Explorer',
      typicalUser: 'Fresher / New-to-campus student',
      mindset: '“I’m excited to meet people, but I don’t know who shares my interests.”',
      needs: [
        'Discover people with similar interests',
        'Find clubs, communities, and campus activities',
        'Know what’s happening around campus',
        'Build a social circle beyond existing friends',
      ],
      painPoints: [
        'Doesn’t know whom to approach',
        'Relies heavily on classmates, WhatsApp groups, and existing friends',
        'Misses activities simply because they don’t know about them',
      ],
    },
    {
      id: 'initiator',
      name: 'Persona 2 — The Initiator',
      typicalUser: 'Student from any year with an idea or activity',
      mindset: '“I know what I want to organize or build, but I struggle to find skilled, available collaborators.”',
      needs: [
        'Find people with specific skills or interests',
        'Create groups around an activity',
        'Organize events, projects, or activities',
        'Quickly identify students who are interested and available',
      ],
      painPoints: [
        'Has to search through multiple WhatsApp/Telegram groups',
        'Struggles to find the right people, not just more people',
        'Good ideas often fail because there aren’t enough participants',
      ],
    },
  ] satisfies PersonaProfile[],

  prototypeScreens: [
    {
      id: 'onboarding',
      step: '01',
      title: 'Onboarding & College Verification',
      summary:
        'Students verify their institutional email (e.g., you@college.ac.in), optionally connect LinkedIn to fetch profile data, and select interests, skills, and hobbies.',
      highlights: ['Secure OTP verification', 'Verified campus-only community', 'Optional LinkedIn skill import'],
    },
    {
      id: 'home',
      step: '02',
      title: 'Home — Intent Feed',
      summary:
        'Core product feed where students post what they want to do (sports, study, hackathons, music) with time, venue, and spots open. Peers express interest and organizers approve participants.',
      highlights: ['Category tabs: All, Sports, Study, Hackathons, Music', 'Create Activity CTA', 'Join request approvals'],
    },
    {
      id: 'explore',
      step: '03',
      title: 'Explore — Discovery Beyond Circles',
      summary:
        'Search People, Groups, and Events across departments and years based on shared skills and interests—solving the campus cold-start problem.',
      highlights: ['People, Groups & Events tabs', 'Skill-tag matching', 'Department & year context'],
    },
    {
      id: 'chat',
      step: '04',
      title: 'Chats — Direct, Group & Anonymous',
      summary:
        'Unified messaging supporting one-to-one direct messages, activity group chats, and privacy-first Anonymous Chat where identity is revealed only by mutual comfort.',
      highlights: ['Direct Messages', 'Activity Group Chats', 'Privacy-first Anonymous Chat'],
    },
    {
      id: 'shake',
      step: '05',
      title: 'Shake to Chat',
      summary:
        'Spontaneous real-time networking: students shake their phone to become discoverable for a timed countdown window and connect anonymously with nearby peers.',
      highlights: ['Timed discoverability window', 'Nearby shared-interest detection', 'Anonymous icebreaker'],
    },
    {
      id: 'profile',
      step: '06',
      title: 'Dynamic Campus Profile',
      summary:
        'Compatibility-focused portfolio showcasing Activities, Collaborations, Communities, Skills, Interests, and Upcoming Activities rather than follower counts.',
      highlights: ['Activity & collaboration counters', 'Verified skills & interests', 'Trust without popularity bias'],
    },
  ] satisfies PrototypeScreen[],

  mvpScope: {
    mustHave: [
      {
        title: 'College Email Authentication & Profiles',
        detail: 'Builds a trusted, verified campus-only community.',
      },
      {
        title: 'Intent Feed (Create & Discover Activities)',
        detail: 'Core product where students post and discover activities.',
      },
      {
        title: 'Activity Details & Join Requests',
        detail: 'Lets students express interest and organizers manage participants.',
      },
      {
        title: 'Search & Basic Filters',
        detail: 'Quickly discover relevant activities and people.',
      },
      {
        title: 'Group Chat & Direct Messages',
        detail: 'Keep users updated on join requests, approvals, and messages.',
      },
      {
        title: 'Notifications',
        detail: 'Timely updates on join requests, approvals, and messages.',
      },
    ],
    shouldHave: [
      { feature: 'Anonymous Chat', rationale: 'Reduces hesitation while interacting with new people.' },
      { feature: 'Communities / Club Pages', rationale: 'Encourages long-term engagement beyond one-time activities.' },
      { feature: 'LinkedIn Integration', rationale: 'Faster profile creation and richer skill information, but not essential.' },
      { feature: 'Basic Recommendations', rationale: 'Suggest relevant activities using interests and profile data.' },
    ],
    notNow: [
      { feature: 'AI Matching Engine', rationale: 'Requires more data and user activity to deliver meaningful recommendations.' },
      { feature: 'Calendar Integration', rationale: 'Useful later but doesn’t solve the primary problem initially.' },
      { feature: 'Location-based Matching', rationale: 'Adds complexity and privacy concerns for an MVP.' },
      { feature: 'Event Integrations', rationale: 'Focus first on student-generated activities.' },
      { feature: 'Advanced Personalization', rationale: 'Depends on scale and behavioral data.' },
    ],
  },

  principles: [
    {
      title: 'Intent over Feed',
      description: 'Prioritize activities and goals instead of passive content consumption.',
    },
    {
      title: 'People over Popularity',
      description: 'Connect students based on compatibility rather than followers or social reach.',
    },
    {
      title: 'Action over Engagement',
      description: 'Measure success through real-world collaboration and completed activities.',
    },
    {
      title: 'Trust over Noise',
      description: 'Build a verified campus network that enables safe and meaningful connections.',
    },
  ],

  roadmap: [
    {
      phase: 'Phase 1 — MVP',
      timeline: 'Month 1–3',
      focusArea: 'Validate core matching experience',
      deliverables: [
        'College authentication & profiles',
        'Activity creation & intent feed',
        'Search, join requests & organizer approval',
        'Direct & group chat + notifications',
      ],
    },
    {
      phase: 'Phase 2 — Growth',
      timeline: 'Month 4–6',
      focusArea: 'Improve engagement & retention',
      deliverables: [
        'Anonymous chat & communities',
        'LinkedIn profile import',
        'Basic recommendations & advanced search',
        'Moderation tools',
      ],
    },
    {
      phase: 'Phase 3 — Scale',
      timeline: 'Month 7+',
      focusArea: 'Intelligent matching & expansion',
      deliverables: [
        'AI-powered matching & calendar integration',
        'Event partnerships & reputation system',
        'Analytics dashboard',
        'Multi-campus rollout',
      ],
    },
  ] satisfies RoadmapPhase[],

  proposedMetrics: {
    disclaimer:
      'All metrics below are documented in the Prodcon case study as proposed/expected target KPIs for post-launch evaluation — not measured production telemetry.',
    northStar: 'Weekly Completed Offline Activities (converting Intent → Match → Group → Real-world Activity)',
    activation: ['≥70% profile completion rate', '≥60% users create or join an activity within their first week'],
    matchingEfficiency: [
      'Median time to first successful match <24 hours',
      '≥80% activities receive at least one qualified participant',
      '≥60% join requests accepted by organizers',
    ],
    engagement: [
      'Weekly Active Users (WAU)',
      'Activities created per week & join requests submitted',
      'Group chats formed & repeat activity participation rate',
    ],
    communityGrowth: [
      'Active communities created',
      'Cross-domain collaborations (Sports, Hackathons, Clubs, Research)',
      '30-day user retention & referral-driven user acquisition',
    ],
  },

  limitationsAndFuture: {
    documentedLimitations: [
      'Primary validation relies on an early discovery survey of n = 34 student responses.',
      'No production software architecture, backend database schema, or live telemetry has been implemented or measured in the deck.',
      'Cold-start density and cross-campus moderation require operational seeding in Phase 1 before AI matching (Phase 3) becomes reliable.',
    ],
    individualContributions: [
      'Resume-verified contributions by Chakshu Shetty: Conducted user research with 34 students and analyzed 6 competitors to identify the intent–people mismatch (64.7% strong interest).',
      'Defined product strategy, user personas, journeys, MVP scope, MoSCoW prioritization, and the 3-phase roadmap as part of the 4-member Team MetricMinds submission.',
    ],
  },
};
