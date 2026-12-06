import { ArrowRight, Download, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Magnetic } from '../components/animations/Magnetic';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { Badge } from '../components/shared/Badge';
import { HorizontalRail } from '../components/shared/HorizontalRail';
import { SectionHeader } from '../components/shared/SectionHeader';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolioData';

export function AboutPage() {
  return (
    <div className="bg-[#faf8f5]/50 py-16 backdrop-blur-xs sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <Badge variant="cobalt">About Me</Badge>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 text-lg font-semibold text-blue-700">{PROFILE.tagline}</p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
              {PROFILE.extendedBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={PROFILE.resumePath}
                  download="Chakshu_Shetty_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
              <Link
                to="/projects/campus-2-prodcon"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
              >
                <span>Campus 2.0 Case Study</span>
                <ArrowRight className="h-4 w-4 text-blue-700" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="warm-card-elevated overflow-hidden rounded-3xl p-4">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <img
                  src="/images/portrait.jpg"
                  alt="Chakshu Shetty"
                  className="h-full w-full object-cover object-[50%_12%]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-2 font-mono text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-blue-700" />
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
          <div className="mt-8">
            <HorizontalRail ariaLabel="Career Focus Areas" hintText="Horizontal scroll · Focus areas">
              {PROFILE.careerDirections.map((item) => (
                <div
                  key={item.title}
                  className="warm-card min-w-[19rem] max-w-[25rem] shrink-0 snap-start rounded-3xl p-6"
                >
                  <h3 className="font-display text-lg font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </HorizontalRail>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-20">
          <SectionHeader eyebrow="Credentials" title="Education, Experience & Recognition" />

          <div className="mt-8">
            <HorizontalRail ariaLabel="Academic & Recognition History" hintText="Horizontal scroll · Credentials" speed={85}>
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="warm-card min-w-[19rem] max-w-[24rem] shrink-0 snap-start rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <GraduationCap className="h-5 w-5 text-blue-700" />
                    <span className="font-mono text-xs text-slate-500">{edu.period}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-700">{edu.degree}</p>
                  <ul className="mt-3 space-y-1 text-sm text-slate-600">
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
                  <Badge variant="violet">Certification · {cert.issuer}</Badge>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950">{cert.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{cert.details}</p>
                </div>
              ))}

              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="warm-card min-w-[19rem] max-w-[23rem] shrink-0 snap-start rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Trophy className="h-4 w-4 text-amber-600" />
                    {ach.scale ? <Badge variant="amber">{ach.scale}</Badge> : null}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950">{ach.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-blue-700">{ach.organization}</p>
                  <p className="mt-2 text-sm text-slate-600">{ach.summary}</p>
                </div>
              ))}

              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="warm-card min-w-[19rem] max-w-[23rem] shrink-0 snap-start rounded-3xl p-6"
                >
                  <span className="font-mono text-xs text-slate-500">{exp.period}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-950">{exp.role}</h3>
                  <p className="mt-0.5 text-xs font-semibold text-blue-700">{exp.organization}</p>
                  <p className="mt-2 text-xs text-slate-600">{exp.bullets[0]}</p>
                </div>
              ))}
            </HorizontalRail>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
