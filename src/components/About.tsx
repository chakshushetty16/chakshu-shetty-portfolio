import { motion } from 'framer-motion';
import { Compass, Cpu, Users } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const PILLAR_ICONS = [Compass, Cpu, Users];

export function About() {
  return (
    <section
      id="about"
      className="border-t border-slate-200/80 bg-white/60 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Connecting AI engineering, user insight, and product growth"
          description="Building products rooted in user research, clear prioritization, and practical technical execution."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {PROFILE.focusPillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
