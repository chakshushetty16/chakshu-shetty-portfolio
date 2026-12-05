import { motion } from 'framer-motion';
import { Award, BadgeCheck, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function EducationCredentials() {
  return (
    <section
      id="education"
      className="border-t border-slate-200/80 bg-white/60 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Background"
          title="Education, Certifications & Achievements"
          description="Academic foundation in AI & Machine Learning paired with national hackathon, product competition, and elected campus leadership recognition."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Education</span>
            </h3>

            {EDUCATION.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h4 className="text-base font-bold text-slate-950 sm:text-lg dark:text-white">
                      {edu.institution}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-400">
                      {edu.degree}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {edu.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {edu.details.map((detail, dIndex) => (
                    <li key={dIndex} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}

            <div className="pt-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                <BadgeCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Certifications</span>
              </h3>

              <div className="mt-4 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <motion.article
                    key={cert.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4 }}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/75"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-base font-bold text-slate-950 dark:text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400">
                          Issued via {cert.issuer}
                        </p>
                      </div>
                      <Award className="h-5 w-5 shrink-0 text-amber-500" />
                    </div>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300">{cert.focus}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              <Trophy className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Leadership &amp; Achievements</span>
            </h3>

            <div className="mt-5 space-y-4">
              {ACHIEVEMENTS.map((achievement, index) => (
                <motion.article
                  key={achievement.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-slate-700"
                >
                  {achievement.scale ? (
                    <span className="inline-block rounded-md bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-medium text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                      {achievement.scale}
                    </span>
                  ) : null}
                  <h4 className="mt-2 text-base font-bold text-slate-950 dark:text-white">
                    {achievement.title}
                  </h4>
                  <p className="mt-0.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
                    {achievement.organization}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {achievement.recognition}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
