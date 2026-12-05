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
import { HorizontalRail } from '../components/shared/HorizontalRail';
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
    <article className="bg-[#faf8f5]/45 pb-24 backdrop-blur-xs">
      <header className="bg-warm-grid border-b border-slate-200/80 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-slate-600 transition-colors hover:text-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <Badge variant="cobalt">{CAMPUS_CASE_STUDY.competition}</Badge>
            <Badge variant="amber">
              <Award className="h-3.5 w-3.5" />
              <span>{CAMPUS_CASE_STUDY.award}</span>
            </Badge>
            <Badge variant="violet">{CAMPUS_CASE_STUDY.teamName}</Badge>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">
            {CAMPUS_CASE_STUDY.title}:{' '}
            <span className="bg-gradient-to-r from-blue-700 via-violet-700 to-cyan-700 bg-clip-text text-transparent">
              {CAMPUS_CASE_STUDY.subtitle}
            </span>
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-xl">
            {CAMPUS_CASE_STUDY.problemOverview}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="warm-card rounded-2xl p-5">
              <p className="font-mono text-xs text-slate-500 uppercase">Core Problem</p>
              <p className="mt-1.5 font-display text-xl font-bold text-slate-950">
                {CAMPUS_CASE_STUDY.coreProblem}
              </p>
            </div>
            <div className="warm-card rounded-2xl p-5">
              <p className="font-mono text-xs text-slate-500 uppercase">Primary Survey</p>
              <p className="mt-1.5 font-display text-xl font-bold text-blue-700">
                34 Student Responses
              </p>
            </div>
            <div className="warm-card rounded-2xl p-5">
              <p className="font-mono text-xs text-slate-500 uppercase">Market Benchmark</p>
              <p className="mt-1.5 font-display text-xl font-bold text-violet-700">
                6 Competitors Analyzed
              </p>
            </div>
            <div className="warm-card rounded-2xl p-5">
              <p className="font-mono text-xs text-slate-500 uppercase">Adoption Validation</p>
              <p className="mt-1.5 font-display text-xl font-bold text-emerald-700">
                64.7% Definite Interest
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600">
            <span className="font-semibold text-slate-800">Team MetricMinds:</span>
            {CAMPUS_CASE_STUDY.teamMembers.map((member) => (
              <span
                key={member}
                className={`rounded-full border px-3 py-1 ${
                  member === 'Chakshu Shetty'
                    ? 'border-blue-300 bg-blue-50 font-semibold text-blue-800'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                {member}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Problem & Discovery Gap */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="01 · Problem Statement"
            title={CAMPUS_CASE_STUDY.coreStatement}
            description="Students already know what they want to do—hackathons, sports, guitar, or study sessions—but current channels fragment discovery."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="warm-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-slate-950">
                Existing Channels &amp; Limitations
              </h3>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 font-mono text-xs text-blue-700 uppercase">
                      <th className="pb-3 pr-4">Existing Channel</th>
                      <th className="pb-3">Documented Limitation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70">
                    {CAMPUS_CASE_STUDY.existingChannels.map((row) => (
                      <tr key={row.channel}>
                        <td className="py-3.5 pr-4 font-semibold text-slate-950">{row.channel}</td>
                        <td className="py-3.5 text-slate-600">{row.limitation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="warm-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
                  Core Collaboration Loop
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-950">
                  {CAMPUS_CASE_STUDY.positioningQuote}
                </h3>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {CAMPUS_CASE_STUDY.coreLoop.map((step, idx) => (
                    <div
                      key={step}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
                    >
                      <span className="font-mono text-[11px] font-semibold text-blue-700">
                        0{idx + 1}
                      </span>
                      <p className="mt-1 font-display text-lg font-bold text-slate-950">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-violet-200 bg-violet-50 p-4 text-xs leading-relaxed text-violet-900">
                Examples identified in discovery: Hackathon → needs designer/developer · Football → needs players · Guitar → needs collaborator · Study → needs study partners.
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Primary Research */}
      <section className="border-t border-slate-200/80 bg-[#f3efe8]/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="02 · Primary User Research (n = 34)"
              title="Quantifying the Campus Discovery Gap"
              description="Direct student survey data establishing collaboration triggers, current workarounds, friction points, and demand for intent-based matching."
            />

            <div className="mt-10">
              <HorizontalRail ariaLabel="Primary Research Charts" hintText="Horizontal scroll · Survey findings">
                {CAMPUS_CASE_STUDY.surveyQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="warm-card min-w-[20rem] max-w-[28rem] shrink-0 snap-start rounded-3xl p-6 sm:min-w-[25rem]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-bold text-slate-950">
                        {q.question}
                      </h3>
                      <span className="shrink-0 font-mono text-[11px] text-slate-500">
                        n = {q.sampleSize}
                      </span>
                    </div>

                    <div className="mt-5 space-y-3.5">
                      {q.responses.map((res) => (
                        <div key={res.label}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-700">{res.label}</span>
                            <span className="font-mono font-semibold text-slate-950">
                              {res.percentage}% ({res.count})
                            </span>
                          </div>
                          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                            <div
                              className="h-full rounded-full"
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
              </HorizontalRail>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Market Landscape in Horizontal Scroll */}
      <section className="border-t border-slate-200/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="03 · Competitive Analysis"
              title="Market Landscape Across 6 Platforms"
              description="Evaluating threat levels and structural white-space where Campus 2.0 wins via real-time, intent-based, offline-completed collaboration."
            />

            <div className="mt-10">
              <HorizontalRail ariaLabel="Competitor Analysis" hintText="Horizontal scroll · 6 Competitors">
                {CAMPUS_CASE_STUDY.competitors.map((comp) => (
                  <div
                    key={comp.name}
                    className="warm-card flex min-w-[20rem] max-w-[25rem] shrink-0 snap-start flex-col justify-between rounded-3xl p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500">
                          Rank #{comp.rank}
                        </span>
                        <Badge variant={comp.rank <= 2 ? 'amber' : 'default'}>
                          {comp.threatLevel}
                        </Badge>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-slate-950">
                        {comp.name}
                      </h3>
                      <p className="mt-3 text-xs font-semibold text-slate-500 uppercase">
                        Why Dangerous
                      </p>
                      <p className="mt-1 text-sm text-slate-700">{comp.whyDangerous}</p>
                    </div>

                    <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5">
                      <p className="font-mono text-[11px] font-semibold text-blue-800 uppercase">
                        Where Campus 2.0 Wins
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-800">
                        {comp.whereCampusWins}
                      </p>
                    </div>
                  </div>
                ))}
              </HorizontalRail>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Target Segment & Personas */}
      <section className="border-t border-slate-200/80 bg-[#f3efe8]/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="04 · Target Segment & User Personas"
              title="Who We Are Building For"
              description="Students with clear intent to collaborate—spanning Explorers seeking circles and Initiators mobilizing skilled teammates."
            />

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <div className="warm-card rounded-3xl p-6 sm:p-8 lg:col-span-5">
                <p className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-700 uppercase">
                  <Users className="h-4 w-4" />
                  <span>User Needs vs. Current Gaps</span>
                </p>
                <div className="mt-5 space-y-3">
                  {CAMPUS_CASE_STUDY.userNeedGaps.map((row) => (
                    <div
                      key={row.need}
                      className="rounded-2xl border border-slate-200 bg-white p-3.5"
                    >
                      <p className="text-sm font-semibold text-slate-950">{row.need}</p>
                      <p className="mt-1 font-mono text-xs text-rose-700">Gap: {row.gap}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="warm-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
                <div className="flex flex-wrap gap-2">
                  {CAMPUS_CASE_STUDY.personas.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePersonaId(p.id)}
                      className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                        activePersonaId === p.id
                          ? 'bg-slate-950 text-white'
                          : 'border border-slate-300 bg-white text-slate-700 hover:border-blue-600'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <p className="font-mono text-xs font-semibold text-violet-700 uppercase">
                    Typical User: {activePersona.typicalUser}
                  </p>
                  <blockquote className="mt-2 rounded-2xl border border-blue-200 bg-blue-50/75 p-4 font-display text-lg font-semibold text-slate-900">
                    {activePersona.mindset}
                  </blockquote>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-xs font-semibold text-emerald-700 uppercase">
                        Needs
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-700">
                        {activePersona.needs.map((n) => (
                          <li key={n} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-xs font-semibold text-rose-700 uppercase">
                        Current Pain Points
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-700">
                        {activePersona.painPoints.map((pp) => (
                          <li key={pp} className="flex items-start gap-2">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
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

      {/* Interactive Prototype Flow & IA */}
      <section className="border-t border-slate-200/80 py-16 sm:py-20">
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
                          ? 'border-blue-600 bg-blue-50 text-slate-950 shadow-xs'
                          : 'border-slate-200 bg-white/85 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-blue-700">
                          {screen.step}
                        </span>
                        <span className="font-display text-sm font-bold">{screen.title}</span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-blue-700" />
                    </button>
                  );
                })}
              </div>

              <div className="warm-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-700 uppercase">
                  <Smartphone className="h-4 w-4" />
                  <span>Prototype Step {activeScreen.step}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">
                  {activeScreen.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  {activeScreen.summary}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-xs text-slate-500 uppercase">Key Design Decisions</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-800">
                    {activeScreen.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-blue-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl border border-slate-200 bg-[#faf8f5] p-5">
                  <p className="flex items-center gap-2 font-mono text-[11px] font-semibold text-violet-700 uppercase">
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>Documented MVP Information Architecture</span>
                  </p>
                  <div className="mt-4 flex flex-col items-center gap-3 text-center font-mono text-xs">
                    <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 font-semibold text-blue-900">
                      Verified Login (College Email)
                    </div>
                    <span className="text-slate-400">↓</span>
                    <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
                      <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                        <p className="font-bold text-slate-950">Home</p>
                        <p className="mt-1 text-[10px] text-slate-500">Create / Join Activity</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                        <p className="font-bold text-slate-950">Discover</p>
                        <p className="mt-1 text-[10px] text-slate-500">People / Groups &amp; Events</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                        <p className="font-bold text-slate-950">Chats</p>
                        <p className="mt-1 text-[10px] text-slate-500">DM, Group &amp; Anonymous</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                        <p className="font-bold text-slate-950">Profile</p>
                        <p className="mt-1 text-[10px] text-slate-500">Edit Skills &amp; Interests</p>
                      </div>
                    </div>
                    <span className="text-slate-400">↓</span>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 font-semibold text-emerald-900">
                      Offline Collaboration
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* MVP Scope & 3-Phase Roadmap in Horizontal Scroll */}
      <section className="border-t border-slate-200/80 bg-[#f3efe8]/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="06 · MVP Scope & Roadmap"
              title="MoSCoW Prioritization & 3-Phase Execution"
              description="Building what validates core intent matching first while deferring AI matching and complex personalization until behavioral scale."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className="warm-card rounded-3xl p-6">
                <Badge variant="cobalt">Must Have · MVP Core</Badge>
                <ul className="mt-5 space-y-3">
                  {CAMPUS_CASE_STUDY.mvpScope.mustHave.map((m) => (
                    <li key={m.title} className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <p className="text-sm font-semibold text-slate-950">{m.title}</p>
                      <p className="mt-1 text-xs text-slate-600">{m.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="warm-card rounded-3xl p-6">
                <Badge variant="violet">Should Have · Post-MVP</Badge>
                <ul className="mt-5 space-y-3">
                  {CAMPUS_CASE_STUDY.mvpScope.shouldHave.map((s) => (
                    <li key={s.feature} className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <p className="text-sm font-semibold text-slate-950">{s.feature}</p>
                      <p className="mt-1 text-xs text-slate-600">{s.rationale}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="warm-card rounded-3xl p-6">
                <Badge variant="default">Not Now · Future Roadmap</Badge>
                <ul className="mt-5 space-y-3">
                  {CAMPUS_CASE_STUDY.mvpScope.notNow.map((n) => (
                    <li key={n.feature} className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <p className="text-sm font-semibold text-slate-950">{n.feature}</p>
                      <p className="mt-1 text-xs text-slate-600">{n.rationale}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12">
              <HorizontalRail ariaLabel="3-Phase Roadmap" hintText="Horizontal scroll · Implementation phases">
                {CAMPUS_CASE_STUDY.roadmap.map((phase) => (
                  <div
                    key={phase.phase}
                    className="warm-card min-w-[20rem] max-w-[26rem] flex-1 shrink-0 snap-start rounded-3xl p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-blue-700">
                        {phase.phase}
                      </span>
                      <Badge variant="violet">{phase.timeline}</Badge>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-slate-950">
                      {phase.focusArea}
                    </h3>
                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {phase.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </HorizontalRail>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Proposed Metrics, Limitations & Contributions */}
      <section className="border-t border-slate-200/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="07 · Vision, Proposed KPIs & Scope"
              title="Product Principles, Target Metrics & Limitations"
              description={CAMPUS_CASE_STUDY.visionStatement}
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CAMPUS_CASE_STUDY.principles.map((p) => (
                <div key={p.title} className="warm-card rounded-2xl p-5">
                  <Compass className="h-5 w-5 text-blue-700" />
                  <h3 className="mt-3 font-display text-base font-bold text-slate-950">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{p.description}</p>
                </div>
              ))}
            </div>

            <div className="warm-card mt-10 rounded-3xl border-amber-300/80 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-950">
                  <Target className="h-5 w-5 text-amber-600" />
                  <span>Proposed Success Metrics (Expected Target KPIs)</span>
                </h3>
                <Badge variant="amber">Proposed Targets · Not Measured Telemetry</Badge>
              </div>
              <p className="mt-2 text-xs text-amber-900">
                {CAMPUS_CASE_STUDY.proposedMetrics.disclaimer}
              </p>

              <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4">
                <p className="font-mono text-[11px] font-semibold text-blue-800 uppercase">
                  Proposed North Star Metric
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-950">
                  {CAMPUS_CASE_STUDY.proposedMetrics.northStar}
                </p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="font-mono text-xs font-semibold text-blue-700 uppercase">Activation</p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                    {CAMPUS_CASE_STUDY.proposedMetrics.activation.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
                    Matching Efficiency
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                    {CAMPUS_CASE_STUDY.proposedMetrics.matchingEfficiency.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="font-mono text-xs font-semibold text-blue-700 uppercase">Engagement</p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                    {CAMPUS_CASE_STUDY.proposedMetrics.engagement.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="font-mono text-xs font-semibold text-blue-700 uppercase">
                    Community Growth
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                    {CAMPUS_CASE_STUDY.proposedMetrics.communityGrowth.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="warm-card rounded-3xl p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-950">
                  <Layers className="h-4 w-4 text-blue-700" />
                  <span>Individual Contributions (Evidence-Backed)</span>
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {CAMPUS_CASE_STUDY.limitationsAndFuture.individualContributions.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="warm-card rounded-3xl p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-950">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span>Limitations &amp; Future Improvements</span>
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {CAMPUS_CASE_STUDY.limitationsAndFuture.documentedLimitations.map((l) => (
                    <li key={l} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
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
