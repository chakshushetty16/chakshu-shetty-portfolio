import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  GitBranch,
  Layers,
  Smartphone,
  Target,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { Badge } from '../components/shared/Badge';
import { SectionHeader } from '../components/shared/SectionHeader';
import { CAMPUS_CASE_STUDY } from '../data/campusCaseStudy';

export function CaseStudyPage() {
  const [activePersonaId, setActivePersonaId] = useState<string>('explorer');
  const [activeScreenId, setActiveScreenId] = useState<string>('onboarding');

  const activePersona =
    CAMPUS_CASE_STUDY.personas.find((p) => p.id === activePersonaId) ?? CAMPUS_CASE_STUDY.personas[0];
  const activeScreen =
    CAMPUS_CASE_STUDY.prototypeScreens.find((s) => s.id === activeScreenId) ??
    CAMPUS_CASE_STUDY.prototypeScreens[0];

  return (
    <article className="bg-[#060913] pb-24">
      {/* Case Study Hero */}
      <header className="bg-grid-pattern relative border-b border-slate-800/80 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <Badge variant="cyan">{CAMPUS_CASE_STUDY.competition}</Badge>
            <Badge variant="amber">
              <Award className="h-3.5 w-3.5" />
              <span>{CAMPUS_CASE_STUDY.award}</span>
            </Badge>
            <Badge variant="violet">{CAMPUS_CASE_STUDY.teamName}</Badge>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {CAMPUS_CASE_STUDY.title}:{' '}
            <span className="text-gradient-agency">{CAMPUS_CASE_STUDY.subtitle}</span>
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-xl">
            {CAMPUS_CASE_STUDY.problemOverview}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-xs text-slate-400 uppercase">Core Problem</p>
              <p className="mt-1.5 font-display text-xl font-bold text-white">
                {CAMPUS_CASE_STUDY.coreProblem}
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-xs text-slate-400 uppercase">Primary Survey</p>
              <p className="mt-1.5 font-display text-xl font-bold text-cyan-300">
                34 Student Responses
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-xs text-slate-400 uppercase">Market Benchmark</p>
              <p className="mt-1.5 font-display text-xl font-bold text-violet-300">
                6 Competitors Analyzed
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-xs text-slate-400 uppercase">Adoption Validation</p>
              <p className="mt-1.5 font-display text-xl font-bold text-emerald-300">
                64.7% Definite Interest
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span className="text-slate-300">Team MetricMinds:</span>
            {CAMPUS_CASE_STUDY.teamMembers.map((member) => (
              <span
                key={member}
                className={`rounded-lg border px-2.5 py-1 ${
                  member === 'Chakshu Shetty'
                    ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-200'
                    : 'border-slate-800 bg-slate-900/70 text-slate-300'
                }`}
              >
                {member}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Section 1: Problem & Discovery Gap */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="01 · Problem Statement"
            title={CAMPUS_CASE_STUDY.coreStatement}
            description="Students already know what they want to do—hackathons, sports, guitar, or study sessions—but current channels fragment discovery."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-white">
                Existing Channels &amp; Limitations
              </h3>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 font-mono text-xs text-cyan-400 uppercase">
                      <th className="pb-3 pr-4">Existing Channel</th>
                      <th className="pb-3">Documented Limitation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {CAMPUS_CASE_STUDY.existingChannels.map((row) => (
                      <tr key={row.channel}>
                        <td className="py-3.5 pr-4 font-semibold text-white">{row.channel}</td>
                        <td className="py-3.5 text-slate-300">{row.limitation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-cyan-400 uppercase">Core Collaboration Loop</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {CAMPUS_CASE_STUDY.positioningQuote}
                </h3>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {CAMPUS_CASE_STUDY.coreLoop.map((step, idx) => (
                    <div
                      key={step}
                      className="rounded-2xl border border-slate-800 bg-[#060913]/80 p-4"
                    >
                      <span className="font-mono text-[11px] text-cyan-400">0{idx + 1}</span>
                      <p className="mt-1 font-display text-lg font-bold text-white">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-violet-500/25 bg-violet-500/10 p-4 text-xs leading-relaxed text-violet-200">
                Examples identified in discovery: Hackathon → needs designer/developer · Football → needs players · Guitar → needs collaborator · Study → needs study partners.
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 2: Primary Research (n = 34) */}
      <section className="border-t border-slate-800/80 bg-[#080d1b] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="02 · Primary User Research (n = 34)"
              title="Quantifying the Campus Discovery Gap"
              description="Direct student survey data establishing collaboration triggers, current workarounds, friction points, and demand for intent-based matching."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {CAMPUS_CASE_STUDY.surveyQuestions.map((q) => (
                <div key={q.id} className="glass-panel rounded-3xl p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-bold text-white sm:text-lg">
                      {q.question}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-slate-400">
                      n = {q.sampleSize}
                    </span>
                  </div>

                  <div className="mt-5 space-y-3.5">
                    {q.responses.map((res) => (
                      <div key={res.label}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-200">{res.label}</span>
                          <span className="font-mono font-semibold text-white">
                            {res.percentage}% ({res.count})
                          </span>
                        </div>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${res.percentage}%`,
                              backgroundColor: res.accentColor,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: Market Landscape (6 Competitors) */}
      <section className="border-t border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="03 · Competitive Analysis"
              title="Market Landscape Across 6 Platforms"
              description="Evaluating threat levels and structural white-space where Campus 2.0 wins via real-time, intent-based, offline-completed collaboration."
            />

            <div className="glass-panel mt-10 overflow-hidden rounded-3xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead className="border-b border-slate-800 bg-slate-950/60 font-mono text-xs text-cyan-400 uppercase">
                    <tr>
                      <th className="px-6 py-4">Rank</th>
                      <th className="px-6 py-4">Competitor</th>
                      <th className="px-6 py-4">Threat Level</th>
                      <th className="px-6 py-4">Why Dangerous</th>
                      <th className="px-6 py-4">Where Campus 2.0 Wins</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {CAMPUS_CASE_STUDY.competitors.map((comp) => (
                      <tr key={comp.name} className="hover:bg-slate-900/40">
                        <td className="px-6 py-4 font-mono text-slate-400">#{comp.rank}</td>
                        <td className="px-6 py-4 font-display font-bold text-white">{comp.name}</td>
                        <td className="px-6 py-4">
                          <Badge variant={comp.rank <= 2 ? 'amber' : 'default'}>
                            {comp.threatLevel}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-slate-300">{comp.whyDangerous}</td>
                        <td className="px-6 py-4 text-cyan-200/90">{comp.whereCampusWins}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4: Target Segment & Interactive Personas */}
      <section className="border-t border-slate-800/80 bg-[#080d1b] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="04 · Target Segment & User Personas"
              title="Who We Are Building For"
              description="Students with clear intent to collaborate—spanning Explorers seeking circles and Initiators mobilizing skilled teammates."
            />

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5">
                <p className="flex items-center gap-2 font-mono text-xs text-cyan-400 uppercase">
                  <Users className="h-4 w-4" />
                  <span>User Needs vs. Current Gaps</span>
                </p>
                <div className="mt-5 space-y-3">
                  {CAMPUS_CASE_STUDY.userNeedGaps.map((row) => (
                    <div
                      key={row.need}
                      className="rounded-2xl border border-slate-800 bg-[#060913]/80 p-3.5"
                    >
                      <p className="text-sm font-semibold text-white">{row.need}</p>
                      <p className="mt-1 font-mono text-xs text-rose-300/90">Gap: {row.gap}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
                <div className="flex flex-wrap gap-2">
                  {CAMPUS_CASE_STUDY.personas.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePersonaId(p.id)}
                      className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                        activePersonaId === p.id
                          ? 'bg-cyan-400 text-slate-950'
                          : 'border border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <p className="font-mono text-xs text-violet-300 uppercase">
                    Typical User: {activePersona.typicalUser}
                  </p>
                  <blockquote className="mt-2 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4 font-display text-lg font-semibold text-cyan-200">
                    {activePersona.mindset}
                  </blockquote>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-xs font-semibold text-emerald-400 uppercase">
                        Needs
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-200">
                        {activePersona.needs.map((n) => (
                          <li key={n} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-xs font-semibold text-rose-400 uppercase">
                        Current Pain Points
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-300">
                        {activePersona.painPoints.map((pp) => (
                          <li key={pp} className="flex items-start gap-2">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                            <span>{pp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 5: Interactive Prototype User Journey & Information Architecture */}
      <section className="border-t border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="05 · Prototype & User Journey"
              title="Interactive 6-Screen Product Flow"
              description="Step through the documented Campus 2.0 mobile flows from verified onboarding to offline collaboration."
            />

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <div className="space-y-2.5 lg:col-span-5">
                {CAMPUS_CASE_STUDY.prototypeScreens.map((screen) => {
                  const isActive = screen.id === activeScreenId;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => setActiveScreenId(screen.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                        isActive
                          ? 'border-cyan-400/50 bg-cyan-400/10 text-white'
                          : 'border-slate-800 bg-[#0b1120]/70 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-cyan-400">{screen.step}</span>
                        <span className="font-display text-sm font-bold">{screen.title}</span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-cyan-400" />
                    </button>
                  );
                })}
              </div>

              <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 uppercase">
                  <Smartphone className="h-4 w-4" />
                  <span>Prototype Step {activeScreen.step}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {activeScreen.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {activeScreen.summary}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-xs text-slate-400 uppercase">Key Design Decisions</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {activeScreen.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Documented Navigation Architecture Diagram */}
                <div className="mt-8 rounded-2xl border border-slate-800 bg-[#060913]/85 p-5">
                  <p className="flex items-center gap-2 font-mono text-[11px] text-violet-300 uppercase">
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>Documented MVP Information Architecture</span>
                  </p>
                  <div className="mt-4 flex flex-col items-center gap-3 text-center font-mono text-xs">
                    <div className="rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-cyan-200">
                      Verified Login (College Email)
                    </div>
                    <span className="text-slate-500">↓</span>
                    <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
                      <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
                        <p className="font-bold text-white">Home</p>
                        <p className="mt-1 text-[10px] text-slate-400">Create / Join Activity</p>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
                        <p className="font-bold text-white">Discover</p>
                        <p className="mt-1 text-[10px] text-slate-400">People / Groups &amp; Events</p>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
                        <p className="font-bold text-white">Chats</p>
                        <p className="mt-1 text-[10px] text-slate-400">DM, Group &amp; Anonymous</p>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
                        <p className="font-bold text-white">Profile</p>
                        <p className="mt-1 text-[10px] text-slate-400">Edit Skills &amp; Interests</p>
                      </div>
                    </div>
                    <span className="text-slate-500">↓</span>
                    <div className="rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-emerald-200">
                      Offline Collaboration
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 6: MVP Prioritization & 3-Phase Roadmap */}
      <section className="border-t border-slate-800/80 bg-[#080d1b] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="06 · MVP Scope & Roadmap"
              title="MoSCoW Prioritization & 3-Phase Execution"
              description="Building what validates core intent matching first while deferring AI matching and complex personalization until behavioral scale."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className="glass-panel rounded-3xl border-cyan-500/25 p-6">
                <Badge variant="cyan">Must Have · MVP Core</Badge>
                <ul className="mt-5 space-y-3">
                  {CAMPUS_CASE_STUDY.mvpScope.mustHave.map((m) => (
                    <li key={m.title} className="rounded-xl border border-slate-800 bg-[#060913]/80 p-3.5">
                      <p className="text-sm font-semibold text-white">{m.title}</p>
                      <p className="mt-1 text-xs text-slate-400">{m.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-3xl border-violet-500/25 p-6">
                <Badge variant="violet">Should Have · Post-MVP</Badge>
                <ul className="mt-5 space-y-3">
                  {CAMPUS_CASE_STUDY.mvpScope.shouldHave.map((s) => (
                    <li key={s.feature} className="rounded-xl border border-slate-800 bg-[#060913]/80 p-3.5">
                      <p className="text-sm font-semibold text-white">{s.feature}</p>
                      <p className="mt-1 text-xs text-slate-400">{s.rationale}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-3xl p-6">
                <Badge variant="default">Not Now · Future Roadmap</Badge>
                <ul className="mt-5 space-y-3">
                  {CAMPUS_CASE_STUDY.mvpScope.notNow.map((n) => (
                    <li key={n.feature} className="rounded-xl border border-slate-800 bg-[#060913]/80 p-3.5">
                      <p className="text-sm font-semibold text-white">{n.feature}</p>
                      <p className="mt-1 text-xs text-slate-400">{n.rationale}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {CAMPUS_CASE_STUDY.roadmap.map((phase) => (
                <div key={phase.phase} className="glass-panel rounded-3xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-cyan-400">{phase.phase}</span>
                    <Badge variant="violet">{phase.timeline}</Badge>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">{phase.focusArea}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {phase.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 7: Vision, Proposed KPIs, Limitations & Contributions */}
      <section className="border-t border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="07 · Vision, Proposed KPIs & Scope"
              title="Product Principles, Target Metrics & Limitations"
              description={CAMPUS_CASE_STUDY.visionStatement}
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CAMPUS_CASE_STUDY.principles.map((p) => (
                <div key={p.title} className="glass-panel rounded-2xl p-5">
                  <Compass className="h-5 w-5 text-cyan-400" />
                  <h3 className="mt-3 font-display text-base font-bold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{p.description}</p>
                </div>
              ))}
            </div>

            <div className="glass-panel mt-10 rounded-3xl border-amber-500/25 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-white">
                  <Target className="h-5 w-5 text-amber-400" />
                  <span>Proposed Success Metrics (Expected Target KPIs)</span>
                </h3>
                <Badge variant="amber">Proposed Targets · Not Measured Telemetry</Badge>
              </div>
              <p className="mt-2 text-xs text-amber-200/90">
                {CAMPUS_CASE_STUDY.proposedMetrics.disclaimer}
              </p>

              <div className="mt-5 rounded-2xl border border-cyan-500/25 bg-cyan-500/10 p-4">
                <p className="font-mono text-[11px] text-cyan-300 uppercase">Proposed North Star Metric</p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {CAMPUS_CASE_STUDY.proposedMetrics.northStar}
                </p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-800 bg-[#060913]/80 p-4">
                  <p className="font-mono text-xs font-semibold text-cyan-400 uppercase">Activation</p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                    {CAMPUS_CASE_STUDY.proposedMetrics.activation.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-[#060913]/80 p-4">
                  <p className="font-mono text-xs font-semibold text-cyan-400 uppercase">
                    Matching Efficiency
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                    {CAMPUS_CASE_STUDY.proposedMetrics.matchingEfficiency.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-[#060913]/80 p-4">
                  <p className="font-mono text-xs font-semibold text-cyan-400 uppercase">Engagement</p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                    {CAMPUS_CASE_STUDY.proposedMetrics.engagement.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-[#060913]/80 p-4">
                  <p className="font-mono text-xs font-semibold text-cyan-400 uppercase">
                    Community Growth
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                    {CAMPUS_CASE_STUDY.proposedMetrics.communityGrowth.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                  <Layers className="h-4 w-4 text-cyan-400" />
                  <span>Individual Contributions (Evidence-Backed)</span>
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {CAMPUS_CASE_STUDY.limitationsAndFuture.individualContributions.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-3xl p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                  <AlertTriangle className="h-4 w-4 text-amber-400" />
                  <span>Limitations &amp; Future Improvements</span>
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {CAMPUS_CASE_STUDY.limitationsAndFuture.documentedLimitations.map((l) => (
                    <li key={l} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </article>
  );
}
