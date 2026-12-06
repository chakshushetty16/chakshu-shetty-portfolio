import { CheckCircle2, Cpu, Users } from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS_DUAL } from '../../data/portfolioData';
import { HorizontalRail } from '../shared/HorizontalRail';

export function SkillsMatrix() {
  const [filter, setFilter] = useState<'all' | 'tech' | 'non-tech'>('all');

  const activeGroups =
    filter === 'all'
      ? SKILL_GROUPS_DUAL
      : SKILL_GROUPS_DUAL.filter((g) => g.id === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
            filter === 'all'
              ? 'bg-slate-950 text-white'
              : 'border border-slate-300 bg-white/85 text-slate-700 hover:border-blue-600'
          }`}
        >
          All Skills ({SKILL_GROUPS_DUAL.reduce((acc, g) => acc + g.skills.length, 0)})
        </button>
        <button
          type="button"
          onClick={() => setFilter('tech')}
          className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
            filter === 'tech'
              ? 'bg-blue-700 text-white'
              : 'border border-slate-300 bg-white/85 text-slate-700 hover:border-blue-600'
          }`}
        >
          Tech Skills ({SKILL_GROUPS_DUAL[0].skills.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter('non-tech')}
          className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
            filter === 'non-tech'
              ? 'bg-violet-700 text-white'
              : 'border border-slate-300 bg-white/85 text-slate-700 hover:border-violet-600'
          }`}
        >
          Non-Tech Skills ({SKILL_GROUPS_DUAL[1].skills.length})
        </button>
      </div>

      <div
        className={`mt-6 grid gap-5 ${
          filter === 'all' ? 'lg:grid-cols-12' : 'grid-cols-1'
        }`}
      >
        {activeGroups.map((group) => {
          const isTech = group.id === 'tech';
          const colSpanClass =
            filter === 'all' ? (isTech ? 'lg:col-span-7' : 'lg:col-span-5') : '';

          return (
            <div
              key={group.id}
              className={`warm-card-elevated rounded-3xl p-5 sm:p-6 ${colSpanClass}`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isTech ? 'bg-blue-100 text-blue-700' : 'bg-violet-100 text-violet-700'
                  }`}
                >
                  {isTech ? <Cpu className="h-4 w-4" /> : <Users className="h-4 w-4" />}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {group.title}
                  </h3>
                  <p className="text-[11px] leading-snug text-slate-600">{group.subtitle}</p>
                </div>
              </div>

              <div className="mt-4">
                <HorizontalRail
                  ariaLabel={group.title}
                  hintText={`Horizontal scroll · ${group.title}`}
                  speed={95}
                >
                  {group.skills.map((skill) => (
                    <div
                      key={`${group.id}-${skill.name}`}
                      className={`flex shrink-0 snap-start items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-2xs transition-colors ${
                        isTech ? 'hover:border-blue-400' : 'hover:border-violet-400'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          isTech ? 'text-blue-600' : 'text-violet-600'
                        }`}
                      />
                      <span className="whitespace-nowrap font-display text-sm font-bold text-slate-900">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </HorizontalRail>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
