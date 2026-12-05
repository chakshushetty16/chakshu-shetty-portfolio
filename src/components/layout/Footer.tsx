import { ArrowUp, Download, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from '../shared/BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-white">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-slate-400">
            {PROFILE.headline} · {PROFILE.location}
          </p>
          <p className="mt-2 font-mono text-[11px] text-slate-500">
            © {CURRENT_YEAR} {PROFILE.name}. Built with React, TypeScript, Three.js, GSAP &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400">
          <Link to="/about" className="transition-colors hover:text-cyan-300">
            About
          </Link>
          <Link to="/projects" className="transition-colors hover:text-cyan-300">
            Projects
          </Link>
          <Link to="/projects/campus-2-prodcon" className="transition-colors hover:text-cyan-300">
            Campus 2.0 Case Study
          </Link>
          <Link to="/skills" className="transition-colors hover:text-cyan-300">
            Skills &amp; Tech Report
          </Link>
          <Link to="/contact" className="transition-colors hover:text-cyan-300">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Chakshu Shetty"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumePath}
            download="Chakshu_Shetty_Resume.pdf"
            aria-label="Download Resume PDF"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <Download className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white transition-transform hover:scale-105"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
