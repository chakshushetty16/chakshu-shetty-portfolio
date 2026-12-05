import { CheckCircle2, Compass } from 'lucide-react';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { Badge } from '../components/shared/Badge';
import { HorizontalRail } from '../components/shared/HorizontalRail';
import { SectionHeader } from '../components/shared/SectionHeader';
import { SkillsMatrix } from '../components/skills/SkillsMatrix';
import { TECH_ECOSYSTEM_REPORT } from '../data/techEcosystemData';

export function SkillsPage() {
  return (
    <div className="bg-[#faf8f5]/50 py-16 backdrop-blur-xs sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Verified Skills"
          title="Tech & Non-Tech Capabilities"
          description="Organized cleanly into Tech Skills and Non-Tech Skills in horizontal scroll rails. Every listed item is verified in Chakshu_Shetty.pdf, BUGSage, or Campus 2.0."
        />

        <div className="mt-10">
          <SkillsMatrix />
        </div>

        <ScrollReveal className="mt-24 border-t border-slate-200/80 pt-16">
          <SectionHeader
            eyebrow="Technology Landscape Report"
            title="Verified Stack vs. Global Ecosystem Roadmap"
            description="A transparent breakdown separating skills demonstrated today from recommended next-step technologies worth learning."
          />

          <div className="mt-10">
            <HorizontalRail ariaLabel="Technology Ecosystem Tiers" hintText="Horizontal scroll · 5 Ecosystem Tiers">
              {TECH_ECOSYSTEM_REPORT.map((tier) => {
                const isVerified = tier.statusType === 'verified';
                return (
                  <div
                    key={tier.id}
                    className="warm-card-elevated min-w-[20rem] max-w-[27rem] shrink-0 snap-start rounded-3xl p-6 sm:min-w-[25rem]"
                  >
                    <Badge variant={isVerified ? 'cobalt' : 'violet'}>
                      {isVerified ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Compass className="h-3.5 w-3.5" />
                      )}
                      <span>{tier.badge}</span>
                    </Badge>

                    <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                      {tier.tierTitle}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{tier.description}</p>

                    <div className="mt-5 space-y-3">
                      {tier.categories.map((cat) => (
                        <div
                          key={cat.domain}
                          className="rounded-2xl border border-slate-200/90 bg-white/95 p-3.5"
                        >
                          <p className="font-mono text-[11px] font-semibold text-slate-500 uppercase">
                            {cat.domain}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {cat.items.map((item) => (
                              <span
                                key={item}
                                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                                  isVerified
                                    ? 'border-blue-200 bg-blue-50 text-blue-800'
                                    : 'border-violet-200 bg-violet-50 text-violet-800'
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
            </HorizontalRail>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
