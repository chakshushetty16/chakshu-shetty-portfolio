import { ArrowUpRight, CheckCircle2, Info, X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../../types/portfolio';
import { Badge } from '../shared/Badge';

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <Badge variant="cyan">{project.category}</Badge>

        <h3 id="modal-project-title" className="mt-4 pr-10 font-display text-2xl font-bold text-white sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-cyan-300">
          {project.subtitle} · {project.context}
        </p>

        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">{project.summary}</p>

        <div className="mt-6">
          <p className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Verified Contributions
          </p>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
            {project.contributions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <p className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Technologies &amp; Methods
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1 font-mono text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <span>{project.repoStatusNote}</span>
        </div>

        {project.routePath ? (
          <div className="mt-6 flex justify-end">
            <Link
              to={project.routePath}
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-bold text-slate-950"
            >
              <span>Open Complete Case Study</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
