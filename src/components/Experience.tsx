import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="border-t border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internships & Leadership Execution"
          description="Hands-on experience across AI workflow automation, campus ecosystem growth, and nationwide event marketing."
        />

        <div className="mt-12 space-y-6">
          {EXPERIENCES.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-slate-300 hover:shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-slate-700"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-medium text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                      <Briefcase className="h-3 w-3" />
                      {item.type}
                    </span>
                    {item.location ? (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {item.organization}
                  </p>
                </div>

                <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>{item.period}</span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.bullets.map((bullet, bIndex) => (
                  <li key={bIndex} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
