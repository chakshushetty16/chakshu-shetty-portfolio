import { PROFILE } from '../data/portfolioData';

export function Navbar() {
  return (
    <header className="nav">
      <div className="wrap nav__in">
        <a className="brand" href="#top" aria-label="Chakshu Shetty, home">
          {PROFILE.name}
        </a>

        <nav aria-label="Primary">
          <ul>
            <li>
              <a href="#work">Work</a>
            </li>
            <li>
              <a href="#experience">Experience</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href={PROFILE.resumePath} download="Chakshu_Shetty_Resume.pdf">
                Resume
              </a>
            </li>
            <li>
              <a className="btn btn--fill" href="#contact">
                Get in touch
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
