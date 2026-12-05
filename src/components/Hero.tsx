import { Download, Mail } from 'lucide-react';
import type { CSSProperties } from 'react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Tile } from './Tile';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="name">
      <div className="aurora" aria-hidden="true" />

      <div className="wrap hero__grid">
        <div>
          <p className="pill">
            <span className="dot" aria-hidden="true" />
            <span>Open to Product Management internships</span>
          </p>

          <h1 className="display" id="name">
            <span className="w" style={{ '--i': 0 } as CSSProperties}>
              Chakshu
            </span>{' '}
            <span className="w" style={{ '--i': 1 } as CSSProperties}>
              Shetty
            </span>
          </h1>

          <p className="role">
            Aspiring Product Manager <i aria-hidden="true">|</i> Marketing <i aria-hidden="true">|</i>{' '}
            Strategy <i aria-hidden="true">|</i> AI-Driven Products
          </p>

          <p className="intro">
            Computer Science undergraduate (AI &amp; ML) at IIIT Nagpur who identifies user needs,
            turns insights into product solutions, and drives growth through data-driven decisions,
            technical understanding and business strategy.
          </p>

          <div className="cta">
            <a className="btn btn--fill btn--lg" href="#case">
              View case study
            </a>
            <a
              className="btn btn--lg"
              href={PROFILE.resumePath}
              download="Chakshu_Shetty_Resume.pdf"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download resume</span>
            </a>
            <a className="btn btn--lg" href="#contact">
              Get in touch
            </a>
          </div>

          <div className="meta-row mono">
            <span>Nagpur, India</span>
            <a className="ulink" href={`mailto:${PROFILE.email}`}>
              <Mail size={14} style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '.35rem' }} />
              {PROFILE.email}
            </a>
            <a className="ulink" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon className="inline-icon" />
              <span style={{ marginInlineStart: '.35rem' }}>LinkedIn</span>
            </a>
            <a className="ulink" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon className="inline-icon" />
              <span style={{ marginInlineStart: '.35rem' }}>GitHub</span>
            </a>
          </div>
        </div>

        <Tile className="portrait rv" ariaLabelledBy="portrait-caption">
          <div className="portrait__frame">
            <img
              src="/images/portrait.jpg"
              alt="Chakshu Shetty smiling in a grey blazer"
              className="portrait__img"
              loading="eager"
            />
            <img
              src="/images/candid.jpg"
              alt="Chakshu Shetty candid editorial portrait"
              className="portrait__img portrait__img--alt"
              loading="lazy"
            />
          </div>
          <div className="portrait__cap">
            <span id="portrait-caption" className="lbl">
              B.Tech CSE (AI &amp; ML) &apos;28
            </span>
            <span className="mono" style={{ color: 'var(--mute)' }}>
              IIIT Nagpur
            </span>
          </div>
        </Tile>
      </div>
    </section>
  );
}
