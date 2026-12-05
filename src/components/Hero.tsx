import type { CSSProperties } from 'react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="name">
      <div className="aurora" aria-hidden="true" />

      <div className="wrap">
        <div className="hero__top">
          <div className="avatar">
            <img
              src="/images/portrait.jpg"
              alt="Chakshu Shetty"
              loading="eager"
            />
          </div>
          <p className="pill">
            <span className="dot" aria-hidden="true" />
            <span>Open to Product Management internships</span>
          </p>
        </div>

        <h1 className="display" id="name">
          <span className="w" style={{ '--i': 0 } as CSSProperties}>
            Chakshu
          </span>{' '}
          <span className="w" style={{ '--i': 1 } as CSSProperties}>
            Shetty
          </span>
        </h1>

        <p className="role">
          Aspiring Product Manager <i aria-hidden="true">|</i> Marketing{' '}
          <i aria-hidden="true">|</i> Strategy <i aria-hidden="true">|</i> AI-Driven Products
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
            Download resume
          </a>
          <a className="btn btn--lg" href="#contact">
            Get in touch
          </a>
        </div>

        <div className="meta mono">
          <span>Nagpur, India</span>
          <a className="ulink" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon />
            <span style={{ marginInlineStart: '.35rem' }}>LinkedIn</span>
          </a>
          <a className="ulink" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
            <span style={{ marginInlineStart: '.35rem' }}>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
