import { CheckCircle2, Cpu, Users } from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS_DUAL } from '../../data/portfolioData';
import { Badge } from '../shared/Badge';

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
          const gridColsClass =
            filter === 'all'
              ? isTech
                ? 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4'
                : 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';

          return (
            <div
              key={group.id}
              className={`warm-card-elevated flex flex-col justify-between rounded-3xl p-5 sm:p-6 ${colSpanClass}`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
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
                  <Badge variant={isTech ? 'cobalt' : 'violet'}>
                    {group.skills.length} Verified
                  </Badge>
                </div>

                <div className={`mt-4 grid gap-2 ${gridColsClass}`}>
                  {group.skills.map((skill) => (
                    <div
                      key={`${group.id}-${skill.name}`}
                      className={`flex items-start gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-2.5 shadow-2xs transition-colors ${
                        isTech ? 'hover:border-blue-400' : 'hover:border-violet-400'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isTech ? 'text-blue-600' : 'text-violet-600'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="font-display text-xs font-bold leading-snug text-slate-900 sm:text-sm">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                          {skill.evidence}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
