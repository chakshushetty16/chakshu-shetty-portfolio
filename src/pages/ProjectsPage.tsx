import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectPreviewModal } from '../components/projects/ProjectPreviewModal';
import { HorizontalRail } from '../components/shared/HorizontalRail';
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
    <div className="bg-[#faf8f5]/50 py-16 backdrop-blur-xs sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Gallery"
          title="Case Studies & Engineering Builds"
          description="Filter verified projects by discipline, technology tag, or search keyword."
        />

        <div className="warm-card mt-10 space-y-5 rounded-3xl p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    selectedCategory === category
                      ? 'bg-slate-950 text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-blue-600'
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
                className="w-full rounded-full border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-4">
            <span className="font-mono text-[11px] font-semibold text-slate-500 uppercase">
              Tech Filter:
            </span>
            {allTechs.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                  selectedTech === tech
                    ? 'border border-blue-600 bg-blue-50 font-semibold text-blue-800'
                    : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10">
            <HorizontalRail ariaLabel="Project Showcase" hintText="Horizontal scroll · Project cards">
              {filtered.map((project) => (
                <div
                  key={project.id}
                  className="min-w-[20rem] max-w-[36rem] flex-1 shrink-0 snap-start sm:min-w-[28rem]"
                >
                  <ProjectCard project={project} onPreview={setPreviewProject} />
                </div>
              ))}
            </HorizontalRail>
          </div>
        ) : (
          <div className="warm-card mt-10 rounded-3xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">
              No projects match those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTech('All');
                setQuery('');
              }}
              className="mt-4 rounded-full border border-blue-600 px-4 py-2 text-xs font-semibold text-blue-700"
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
