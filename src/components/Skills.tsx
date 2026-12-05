import type { CSSProperties } from 'react';

const MARQUEE_GROUPS = [
  {
    label: 'Tools & Platforms',
    dur: '38s',
    reverse: false,
    items: ['JIRA', 'Excel', 'SQL', 'MySQL', 'Power BI', 'Lovable', 'n8n', 'Make.com'],
  },
  {
    label: 'Technical Knowledge',
    dur: '44s',
    reverse: true,
    items: ['Python', 'JavaScript', 'React', 'Django', 'NLP', 'LLMs', 'AI/ML Fundamentals', 'REST APIs'],
  },
  {
    label: 'Product & Business',
    dur: '52s',
    reverse: false,
    items: [
      'Product Strategy',
      'Marketing',
      'Stakeholder Management',
      'Strategic Outreach',
      'Cross-functional Collaboration',
      'User Research',
      'Competitive Analysis',
    ],
  },
];

export function Skills() {
  return (
    <section className="sec sec--cv" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <header className="sec__head rv">
          <p className="lbl">Skills</p>
          <h2 id="skills-h">What I work with.</h2>
        </header>
      </div>

      <div className="wrap marq">
        {MARQUEE_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="lbl" style={{ marginBlockEnd: '.75rem' }}>
              {group.label}
            </p>
            <div
              className={`marq__row ${group.reverse ? 'marq__row--r' : ''}`.trim()}
              style={{ '--dur': group.dur } as CSSProperties}
            >
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul aria-hidden="true">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
