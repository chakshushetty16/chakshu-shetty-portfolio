import { CheckCircle2, Compass } from 'lucide-react';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { Badge } from '../components/shared/Badge';
import { SectionHeader } from '../components/shared/SectionHeader';
import { SkillsMatrix } from '../components/skills/SkillsMatrix';
import { TECH_ECOSYSTEM_REPORT } from '../data/techEcosystemData';

export function SkillsPage() {
  return (
    <div className="bg-[#060913] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Verified Skills"
          title="Engineering, AI & Product Capabilities"
          description="Only technologies explicitly verified in Chakshu_Shetty.pdf or project/case-study artifacts are marked as current personal skills."
        />

        <div className="mt-10">
          <SkillsMatrix />
        </div>

        <ScrollReveal className="mt-24 border-t border-slate-800/80 pt-16">
          <SectionHeader
            eyebrow="Technology Landscape Report"
            title="Verified Stack vs. Global Ecosystem Roadmap"
            description="A transparent breakdown separating skills demonstrated today from high-value technologies recommended for global software engineering and AI product roles."
          />

          <div className="mt-10 space-y-6">
            {TECH_ECOSYSTEM_REPORT.map((tier) => {
              const isVerified = tier.statusType === 'verified';
              return (
                <div
                  key={tier.id}
                  className={`glass-panel rounded-3xl p-6 sm:p-8 ${
                    isVerified ? 'border-cyan-500/20' : 'border-violet-500/25'
                  }`}
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <h3 className="font-display text-xl font-bold text-white">{tier.tierTitle}</h3>
                    <Badge variant={isVerified ? 'cyan' : 'violet'}>
                      {isVerified ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Compass className="h-3.5 w-3.5" />
                      )}
                      <span>{tier.badge}</span>
                    </Badge>
                  </div>

                  <p className="mt-2 text-sm text-slate-300">{tier.description}</p>

                  <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {tier.categories.map((cat) => (
                      <div
                        key={cat.domain}
                        className="rounded-2xl border border-slate-800/80 bg-[#060913]/75 p-4"
                      >
                        <p className="font-mono text-xs font-semibold text-slate-300 uppercase">
                          {cat.domain}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {cat.items.map((item) => (
                            <span
                              key={item}
                              className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${
                                isVerified
                                  ? 'border-cyan-500/25 bg-cyan-500/10 text-cyan-200'
                                  : 'border-violet-500/25 bg-violet-500/10 text-violet-200'
                              }`}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
