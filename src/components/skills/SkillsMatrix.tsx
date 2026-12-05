import { CheckCircle2, Info } from 'lucide-react';
import { useState } from 'react';
import { VERIFIED_SKILL_CATEGORIES } from '../../data/portfolioData';
import { Badge } from '../shared/Badge';

export function SkillsMatrix() {
  const [activeId, setActiveId] = useState<string>('all');

  const categories =
    activeId === 'all'
      ? VERIFIED_SKILL_CATEGORIES
      : VERIFIED_SKILL_CATEGORIES.filter((cat) => cat.id === activeId);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveId('all')}
          className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
            activeId === 'all'
              ? 'bg-cyan-400 font-bold text-slate-950'
              : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
          }`}
        >
          All Verified Categories
        </button>

        {VERIFIED_SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveId(cat.id)}
            className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
              activeId === cat.id
                ? 'bg-cyan-400 font-bold text-slate-950'
                : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-cyan-500/30"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white">{cat.title}</h3>
                <Badge variant={cat.skills.length > 0 ? 'cyan' : 'amber'}>
                  {cat.skills.length > 0 ? `${cat.skills.length} Verified` : 'None Claimed'}
                </Badge>
              </div>
              <p className="mt-1 font-mono text-[11px] text-slate-400">{cat.provenance}</p>

              {cat.skills.length > 0 ? (
                <ul className="mt-5 space-y-2.5">
                  {cat.skills.map((skill) => (
                    <li
                      key={`${cat.id}-${skill.name}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#060913]/70 px-3.5 py-2.5"
                    >
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-100">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                        {skill.name}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{skill.evidence}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-200/90">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{cat.emptyNote}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
