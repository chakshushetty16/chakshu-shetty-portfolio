import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>
          © {CURRENT_YEAR} {PROFILE.name}
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
          <a className="ulink" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="ulink" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="ulink" href={PROFILE.resumePath} download="Chakshu_Shetty_Resume.pdf">
            Resume PDF
          </a>
          <span>Nagpur, India</span>
        </div>
      </div>
    </footer>
  );
}
