import { ArrowRight, Award, Briefcase, Compass, GraduationCap, Layers, Trophy } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { ContactSection } from '../components/contact/ContactSection';
import { HeroSection } from '../components/hero/HeroSection';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectPreviewModal } from '../components/projects/ProjectPreviewModal';
import { Badge } from '../components/shared/Badge';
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

      {/* Light-Contrast Editorial Introduction Band */}
      <section className="contrast-light-panel py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionHeader
                  light
                  eyebrow="Introduction"
                  title="Engineering rigor meets product strategy."
                  description="Bridging AI & Machine Learning fundamentals with user discovery, workflow automation, and cross-functional execution."
                />
                <Link
                  to="/about"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  <span>Read Full Profile</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
                {PROFILE.careerDirections.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <Compass className="h-4 w-4 text-blue-600" />
                      <h3 className="font-display text-lg font-bold text-slate-950">{pillar.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Projects & Campus 2.0 Spotlight */}
      <section className="bg-grid-pattern border-t border-slate-800/80 py-20 sm:py-28">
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
                className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <span>All Projects &amp; Filters</span>
                <ArrowRight className="h-4 w-4 text-cyan-400" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Prominent Campus 2.0 Callout Banner */}
          <ScrollReveal className="mt-10">
            <div className="glass-panel relative overflow-hidden rounded-3xl border border-cyan-500/25 p-6 sm:p-8 lg:p-10">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="cyan">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Featured Case Study</span>
                    </Badge>
                    <Badge variant="amber">3rd Place · 500+ Applicants · PRODCON MANIT Bhopal</Badge>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    Campus 2.0 — Intent-Based Campus Collaboration Platform
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Solved the “Intent–People Mismatch” across campus communities through 34 student interviews (64.7% definite adoption interest), 6 competitor benchmarks, 6 prototype user flows, MoSCoW MVP prioritization, and a 3-phase rollout roadmap.
                  </p>
                </div>
                <div className="flex lg:col-span-4 lg:justify-end">
                  <Link
                    to="/projects/campus-2-prodcon"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform hover:-translate-y-0.5"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} onPreview={setPreviewProject} />
            ))}
          </div>
        </div>
      </section>

      {/* Verified Technical & Product Expertise */}
      <section className="border-t border-slate-800/80 bg-[#080d1b] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Verified Capabilities"
                title="Technical & Product Skills"
                description="Every skill listed below is backed by direct evidence in my resume, BUGSage build, or Campus 2.0 case study."
              />
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <span>Skills &amp; Tech Landscape Report</span>
                <ArrowRight className="h-4 w-4 text-cyan-400" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <SkillsMatrix />
          </div>
        </div>
      </section>

      {/* Experience, Education & Achievements */}
      <section className="border-t border-slate-800/80 bg-[#060913] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Track Record"
              title="Experience, Education & Recognition"
              description="Practical execution across AI automation internships, developer community growth, and national student competitions."
            />
          </ScrollReveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                <Briefcase className="h-4 w-4" />
                <span>Experience &amp; Leadership</span>
              </p>

              {EXPERIENCES.map((exp) => (
                <ScrollReveal key={exp.id}>
                  <article className="glass-panel rounded-2xl p-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <Badge variant="violet">{exp.category}</Badge>
                        <h3 className="mt-3 font-display text-xl font-bold text-white">{exp.role}</h3>
                        <p className="text-sm font-medium text-cyan-300">{exp.organization}</p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-slate-400">{exp.period}</span>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm text-slate-300">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </p>

                <div className="mt-4 space-y-4">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="glass-panel rounded-2xl p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-white">{edu.institution}</h3>
                        <span className="shrink-0 font-mono text-[11px] text-slate-400">{edu.period}</span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-cyan-300">{edu.degree}</p>
                      <ul className="mt-3 space-y-1 text-xs text-slate-300">
                        {edu.details.map((d, i) => (
                          <li key={i}>• {d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                  <Award className="h-4 w-4" />
                  <span>Certifications</span>
                </p>
                <div className="mt-4 space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.id} className="glass-panel rounded-2xl p-5">
                      <h3 className="font-display text-base font-bold text-white">{cert.title}</h3>
                      <p className="mt-0.5 font-mono text-xs text-cyan-300">{cert.issuer}</p>
                      <p className="mt-2 text-xs text-slate-300">{cert.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                  <Trophy className="h-4 w-4" />
                  <span>Achievements</span>
                </p>
                <div className="mt-4 space-y-3">
                  {ACHIEVEMENTS.map((ach) => (
                    <div key={ach.id} className="glass-panel rounded-2xl p-5">
                      {ach.scale ? <Badge variant="amber">{ach.scale}</Badge> : null}
                      <h3 className="mt-2 font-display text-base font-bold text-white">{ach.title}</h3>
                      <p className="mt-0.5 font-mono text-xs text-cyan-300">{ach.organization}</p>
                      <p className="mt-1.5 text-xs text-slate-300">{ach.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-slate-800/80 bg-[#080d1b] py-20 sm:py-28">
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
