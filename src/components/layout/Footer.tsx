import { ArrowUp, Download, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from '../shared/BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-[#f3efe8]/85 py-12 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-slate-950">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-slate-600">
            {PROFILE.headline} · {PROFILE.location}
          </p>
          <p className="mt-2 font-mono text-[11px] text-slate-500">
            © {CURRENT_YEAR} {PROFILE.name}. Built with React, TypeScript, Three.js, GSAP &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
          <Link to="/about" className="transition-colors hover:text-blue-700">
            About
          </Link>
          <Link to="/projects" className="transition-colors hover:text-blue-700">
            Projects
          </Link>
          <Link to="/projects/campus-2-prodcon" className="transition-colors hover:text-blue-700">
            Campus 2.0 Case Study
          </Link>
          <Link to="/skills" className="transition-colors hover:text-blue-700">
            Skills &amp; Tech Report
          </Link>
          <Link to="/contact" className="transition-colors hover:text-blue-700">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Chakshu Shetty"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumePath}
            download="Chakshu_Shetty_Resume.pdf"
            aria-label="Download Resume PDF"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
          >
            <Download className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-white transition-transform hover:scale-105 hover:bg-blue-700"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
