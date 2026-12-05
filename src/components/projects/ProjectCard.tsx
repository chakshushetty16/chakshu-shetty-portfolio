import { ArrowUpRight, Eye, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../../types/portfolio';
import { TiltCard } from '../animations/TiltCard';
import { Badge } from '../shared/Badge';

interface ProjectCardProps {
  project: ProjectItem;
  onPreview: (project: ProjectItem) => void;
  className?: string;
}

export function ProjectCard({ project, onPreview, className = '' }: ProjectCardProps) {
  const isStrategy = project.category === 'Product Strategy';

  return (
    <TiltCard className={`h-full ${className}`}>
      <article className="flex h-full flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={isStrategy ? 'cobalt' : 'violet'}>
              {isStrategy ? <Layers className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
              <span>{project.category}</span>
            </Badge>
            <span className="font-mono text-[11px] text-slate-500">{project.context}</span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm font-semibold text-blue-700">{project.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{project.summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-800"
              >
                {metric}
              </span>
            ))}
          </div>

          <ul className="mt-5 space-y-2 text-sm text-slate-700">
            {project.contributions.map((point, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 border-t border-slate-200/80 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-[#faf8f5] px-2.5 py-1 font-mono text-xs text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {project.routePath ? (
              <Link
                to={project.routePath}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>Explore Full Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => onPreview(project)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-700"
            >
              <Eye className="h-3.5 w-3.5 text-blue-700" />
              <span>Quick Preview</span>
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
