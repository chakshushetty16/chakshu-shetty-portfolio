import { motion } from 'framer-motion';
import { Code2, Database, Layers, Lightbulb, Sparkles, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Layers,
  'ai-apis': Sparkles,
  databases: Database,
  'tools-automation': Wrench,
  'product-business': Lightbulb,
};

export function Skills() {
  return (
    <section id="skills" className="border-t border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical & Product Skills"
          description="A cross-functional toolkit spanning programming, AI/ML fundamentals, analytics, automation workflows, and product strategy."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-blue-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50/70 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:bg-blue-950/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
