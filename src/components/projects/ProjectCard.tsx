import { ArrowUpRight, Eye, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../../types/portfolio';
import { TiltCard } from '../animations/TiltCard';
import { Badge } from '../shared/Badge';

interface ProjectCardProps {
  project: ProjectItem;
  onPreview: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onPreview }: ProjectCardProps) {
  const isStrategy = project.category === 'Product Strategy';

  return (
    <TiltCard className="h-full">
      <article className="flex h-full flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={isStrategy ? 'cyan' : 'violet'}>
              {isStrategy ? <Layers className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
              <span>{project.category}</span>
            </Badge>
            <span className="font-mono text-[11px] text-slate-400">{project.context}</span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-cyan-300/90">{project.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300"
              >
                {metric}
              </span>
            ))}
          </div>

          <ul className="mt-5 space-y-2 text-sm text-slate-300">
            {project.contributions.map((point, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 border-t border-slate-800/80 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {project.routePath ? (
              <Link
                to={project.routePath}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2 text-xs font-bold text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                <span>Explore Full Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => onPreview(project)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <Eye className="h-3.5 w-3.5 text-cyan-400" />
              <span>Quick Preview</span>
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
