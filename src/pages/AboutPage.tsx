import { ArrowRight, Download, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { Badge } from '../components/shared/Badge';
import { SectionHeader } from '../components/shared/SectionHeader';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolioData';

export function AboutPage() {
  return (
    <div className="bg-[#060913] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <Badge variant="cyan">About Me</Badge>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 text-lg font-semibold text-cyan-300">{PROFILE.tagline}</p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
              {PROFILE.extendedBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.resumePath}
                download="Chakshu_Shetty_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-bold text-slate-950"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <Link
                to="/projects/campus-2-prodcon"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-400/50"
              >
                <span>Campus 2.0 Case Study</span>
                <ArrowRight className="h-4 w-4 text-cyan-400" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel overflow-hidden rounded-3xl p-4">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
                <img
                  src="/images/portrait.jpg"
                  alt="Chakshu Shetty"
                  className="h-full w-full object-cover object-[50%_12%]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-2 font-mono text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                  {PROFILE.location}
                </span>
                <span>{PROFILE.availability}</span>
              </div>
            </div>
          </div>
        </div>

        <ScrollReveal className="mt-20">
          <SectionHeader
            eyebrow="Focus Areas"
            title="Career Direction & Strengths"
            description="Combining computer science specialization in AI & Machine Learning with hands-on product discovery and growth execution."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PROFILE.careerDirections.map((item) => (
              <div key={item.title} className="glass-panel rounded-2xl p-6">
                <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-20">
          <SectionHeader
            eyebrow="Credentials"
            title="Education, Experience & Recognition"
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400 uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>Academic Background</span>
              </p>
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="glass-panel rounded-2xl p-6">
                  <div className="flex justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">{edu.institution}</h3>
                    <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-cyan-300">{edu.degree}</p>
                  <ul className="mt-3 space-y-1 text-sm text-slate-300">
                    {edu.details.map((d, i) => (
                      <li key={i}>• {d}</li>
                    ))}
                  </ul>
                </div>
              ))}

              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="glass-panel rounded-2xl p-6">
                  <Badge variant="violet">Certification · {cert.issuer}</Badge>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">{cert.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{cert.details}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400 uppercase">
                <Trophy className="h-4 w-4" />
                <span>Leadership &amp; Achievements</span>
              </p>
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.id} className="glass-panel rounded-2xl p-6">
                  {ach.scale ? <Badge variant="amber">{ach.scale}</Badge> : null}
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{ach.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-cyan-300">{ach.organization}</p>
                  <p className="mt-2 text-sm text-slate-300">{ach.summary}</p>
                </div>
              ))}

              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="glass-panel rounded-2xl p-6">
                  <div className="flex justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-white">{exp.role}</h3>
                    <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-cyan-300">{exp.organization}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
