import { Download, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="nav">
      <div className="wrap nav__in">
        <a className="brand" href="#top" aria-label="Chakshu Shetty, home">
          {PROFILE.name}
        </a>

        <nav aria-label="Primary">
          <ul>
            <li className="nav__hide-sm">
              <a href="#work">Work</a>
            </li>
            <li className="nav__hide-sm">
              <a href="#experience">Experience</a>
            </li>
            <li className="nav__hide-sm">
              <a href="#skills">Skills</a>
            </li>
            <li className="nav__hide-sm">
              <a href={PROFILE.resumePath} download="Chakshu_Shetty_Resume.pdf">
                <Download size={14} style={{ marginInlineEnd: '.35rem' }} aria-hidden="true" />
                Resume
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="btn btn--icon"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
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
