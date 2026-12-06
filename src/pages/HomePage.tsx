import { ArrowRight, Award, Briefcase, Compass, GraduationCap, Layers, Trophy } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Magnetic } from '../components/animations/Magnetic';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { ContactSection } from '../components/contact/ContactSection';
import { HeroSection } from '../components/hero/HeroSection';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectPreviewModal } from '../components/projects/ProjectPreviewModal';
import { Badge } from '../components/shared/Badge';
import { HorizontalRail } from '../components/shared/HorizontalRail';
import { SectionHeader } from '../components/shared/SectionHeader';
import { SkillsMatrix } from '../components/skills/SkillsMatrix';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';

export function HomePage() {
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  return (
    <>
      <HeroSection />

      {/* Introduction & Focus Pillars (Horizontal Rail) */}
      <section className="border-t border-slate-200/80 bg-[#f3efe8]/65 py-20 backdrop-blur-xs sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Introduction"
                title="Engineering rigor meets product strategy."
                description="Bridging AI & Machine Learning fundamentals with user discovery, workflow automation, and cross-functional execution."
              />
              <Magnetic>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 self-start rounded-full bg-slate-950 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-blue-700"
                >
                  <span>Read Full Profile</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Magnetic>
            </div>

            <div className="mt-10">
              <HorizontalRail ariaLabel="Focus Pillars" hintText="Horizontal scroll · Core pillars">
                {PROFILE.careerDirections.map((pillar, index) => (
                  <div
                    key={pillar.title}
                    className="warm-card-elevated flex min-w-[19rem] max-w-[24rem] shrink-0 snap-start flex-col justify-between rounded-3xl p-6 sm:min-w-[23rem]"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold text-blue-700">
                        0{index + 1}
                      </span>
                      <div className="mt-3 flex items-center gap-2.5">
                        <Compass className="h-5 w-5 text-blue-700" />
                        <h3 className="font-display text-xl font-bold text-slate-950">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </HorizontalRail>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Projects & Campus 2.0 Spotlight */}
      <section className="bg-warm-grid border-t border-slate-200/80 bg-[#faf8f5]/55 py-20 backdrop-blur-xs sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Selected Work"
                title="Featured Projects & Case Study"
                description="Product strategy grounded in primary user research alongside full-stack AI and NLP software builds."
              />
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 self-start rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-700"
              >
                <span>All Projects &amp; Filters</span>
                <ArrowRight className="h-4 w-4 text-blue-700" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Dark Focal Bento Card for Contrast */}
          <ScrollReveal className="mt-10">
            <div className="dark-focal-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/15 px-3 py-1 font-mono text-xs font-medium text-cyan-200">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Featured Case Study</span>
                    </span>
                    <span className="inline-flex items-center rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 font-mono text-xs font-medium text-amber-200">
                      3rd Place · 500+ Applicants · PRODCON MANIT Bhopal
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    Campus 2.0 — Intent-Based Campus Collaboration Platform
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Solved the “Intent–People Mismatch” across campus communities through 34 student interviews (64.7% definite adoption interest), 6 competitor benchmarks, 6 prototype user flows, MoSCoW MVP prioritization, and a 3-phase rollout roadmap.
                  </p>
                </div>
                <div className="flex lg:col-span-4 lg:justify-end">
                  <Magnetic>
                    <Link
                      to="/projects/campus-2-prodcon"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition-colors hover:bg-cyan-100"
                    >
                      <span>Read Full Case Study</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <HorizontalRail ariaLabel="Featured Projects" hintText="Horizontal scroll · Projects">
              {PROJECTS.map((project) => (
                <div key={project.id} className="min-w-[20rem] max-w-[36rem] flex-1 shrink-0 snap-start sm:min-w-[28rem]">
                  <ProjectCard project={project} onPreview={setPreviewProject} />
                </div>
              ))}
            </HorizontalRail>
          </div>
        </div>
      </section>

      {/* Skills: Strictly Tech vs. Non-Tech in Compact Horizontal Scroll Rails */}
      <section className="border-t border-slate-200/80 bg-[#f3efe8]/65 py-20 backdrop-blur-xs sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Verified Capabilities"
                title="Tech & Non-Tech Skills"
                description="Organized cleanly into technical engineering capabilities and non-technical product/strategy skills—every item backed by resume or project evidence."
              />
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 self-start rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-700"
              >
                <span>Skills &amp; Tech Landscape Report</span>
                <ArrowRight className="h-4 w-4 text-blue-700" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <SkillsMatrix />
          </div>
        </div>
      </section>

      {/* Experience & Credentials in Horizontal Scroll Rails */}
      <section className="border-t border-slate-200/80 bg-[#faf8f5]/55 py-20 backdrop-blur-xs sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Track Record"
              title="Experience, Education & Recognition"
              description="Practical execution across AI automation internships, developer community growth, and national student competitions."
            />
          </ScrollReveal>

          <div className="mt-12">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
              <Briefcase className="h-4 w-4" />
              <span>Experience &amp; Leadership</span>
            </p>
            <HorizontalRail ariaLabel="Experience" hintText="Circular scroll · Experience timeline" speed={85} alwaysCircular>
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="warm-card-elevated flex min-w-[20rem] max-w-[27rem] shrink-0 snap-start flex-col justify-between rounded-3xl p-6 sm:min-w-[25rem]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Badge variant="violet">{exp.category}</Badge>
                      <span className="font-mono text-xs text-slate-500">{exp.period}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-slate-950">{exp.role}</h3>
                    <p className="text-sm font-semibold text-blue-700">{exp.organization}</p>

                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </HorizontalRail>
          </div>

          <div className="mt-14">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
              <Trophy className="h-4 w-4" />
              <span>Education, Certifications &amp; Awards</span>
            </p>
            <HorizontalRail ariaLabel="Credentials and Awards" hintText="Circular scroll · Education & awards" speed={85} alwaysCircular>
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="warm-card min-w-[19rem] max-w-[24rem] shrink-0 snap-start rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <GraduationCap className="h-5 w-5 text-blue-700" />
                    <span className="font-mono text-[11px] text-slate-500">{edu.period}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-blue-700">{edu.degree}</p>
                  <ul className="mt-3 space-y-1 text-xs text-slate-600">
                    {edu.details.map((d, i) => (
                      <li key={i}>• {d}</li>
                    ))}
                  </ul>
                </div>
              ))}

              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="warm-card min-w-[19rem] max-w-[23rem] shrink-0 snap-start rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Award className="h-5 w-5 text-violet-700" />
                    <Badge variant="violet">{cert.issuer}</Badge>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950">{cert.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{cert.details}</p>
                </div>
              ))}

              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="warm-card min-w-[19rem] max-w-[23rem] shrink-0 snap-start rounded-3xl p-6"
                >
                  {ach.scale ? <Badge variant="amber">{ach.scale}</Badge> : <Badge variant="cobalt">Leadership</Badge>}
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950">{ach.title}</h3>
                  <p className="mt-1 font-mono text-xs text-blue-700">{ach.organization}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{ach.summary}</p>
                </div>
              ))}
            </HorizontalRail>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-slate-200/80 bg-[#f3efe8]/65 py-20 backdrop-blur-xs sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Connect"
              title="Let’s Build Something Impactful"
              description="Reach out for software engineering, AI product, or product management opportunities."
            />
          </ScrollReveal>
          <div className="mt-10">
            <ContactSection />
          </div>
        </div>
      </section>

      <ProjectPreviewModal project={previewProject} onClose={() => setPreviewProject(null)} />
    </>
  );
}
