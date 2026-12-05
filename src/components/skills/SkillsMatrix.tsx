import { CheckCircle2, Cpu, Users } from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS_DUAL } from '../../data/portfolioData';
import { Badge } from '../shared/Badge';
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
          className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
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
          className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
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
          className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
            filter === 'non-tech'
              ? 'bg-violet-700 text-white'
              : 'border border-slate-300 bg-white/85 text-slate-700 hover:border-violet-600'
          }`}
        >
          Non-Tech Skills ({SKILL_GROUPS_DUAL[1].skills.length})
        </button>
      </div>

      <div className="mt-8 space-y-10">
        {activeGroups.map((group) => {
          const isTech = group.id === 'tech';
          return (
            <div key={group.id} className="warm-card-elevated rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      isTech ? 'bg-blue-100 text-blue-700' : 'bg-violet-100 text-violet-700'
                    }`}
                  >
                    {isTech ? <Cpu className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950">{group.title}</h3>
                    <p className="text-xs text-slate-600">{group.subtitle}</p>
                  </div>
                </div>
                <Badge variant={isTech ? 'cobalt' : 'violet'}>
                  {group.skills.length} Verified
                </Badge>
              </div>

              <div className="mt-6">
                <HorizontalRail
                  ariaLabel={group.title}
                  hintText={`Horizontal scroll · ${group.title}`}
                >
                  {group.skills.map((skill) => (
                    <div
                      key={`${group.id}-${skill.name}`}
                      className="flex min-w-[13.5rem] shrink-0 snap-start flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-400"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <CheckCircle2
                          className={`h-4 w-4 ${isTech ? 'text-blue-600' : 'text-violet-600'}`}
                        />
                        <span className="font-mono text-[10px] text-slate-500">
                          {skill.evidence}
                        </span>
                      </div>
                      <p className="mt-4 font-display text-lg font-bold text-slate-900">
                        {skill.name}
                      </p>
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
