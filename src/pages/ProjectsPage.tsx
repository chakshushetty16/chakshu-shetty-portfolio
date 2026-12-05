import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectPreviewModal } from '../components/projects/ProjectPreviewModal';
import { SectionHeader } from '../components/shared/SectionHeader';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';

const CATEGORIES: ProjectCategory[] = ['All', 'Product Strategy', 'AI & Full-Stack'];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [query, setQuery] = useState<string>('');
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  const allTechs = useMemo(() => {
    const set = new Set<string>();
    PROJECTS.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) return false;
      if (selectedTech !== 'All' && !project.technologies.includes(selectedTech)) return false;
      if (query.trim().length > 0) {
        const hay = `${project.title} ${project.subtitle} ${project.summary} ${project.technologies.join(' ')}`.toLowerCase();
        if (!hay.includes(query.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedTech, query]);

  return (
    <div className="bg-[#060913] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Gallery"
          title="Case Studies & Engineering Builds"
          description="Filter verified projects by discipline, technology tag, or search keyword."
        />

        <div className="mt-10 space-y-5 rounded-2xl border border-slate-800/80 bg-[#0b1120]/80 p-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    selectedCategory === category
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search projects"
                placeholder="Search title, stack, or topic..."
                className="w-full rounded-xl border border-slate-800 bg-[#060913] py-2.5 pr-4 pl-10 text-sm text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
            <span className="font-mono text-[11px] text-slate-400 uppercase">Tech Filter:</span>
            {allTechs.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  selectedTech === tech
                    ? 'border border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                    : 'border border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onPreview={setPreviewProject} />
            ))}
          </div>
        ) : (
          <div className="glass-panel mt-10 rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No projects match those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTech('All');
                setQuery('');
              }}
              className="mt-4 rounded-xl border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-300"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <ProjectPreviewModal project={previewProject} onClose={() => setPreviewProject(null)} />
    </div>
  );
}
