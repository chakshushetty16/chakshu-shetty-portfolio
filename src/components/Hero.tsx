import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-96 bg-gradient-to-b from-blue-50/70 via-transparent to-transparent dark:from-blue-950/20"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{PROFILE.availabilityLabel}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08] dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-lg font-semibold text-blue-700 sm:text-xl dark:text-blue-400">
              {PROFILE.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePath}
                download="Chakshu_Shetty_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200/80 pt-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-500" />
                <span>{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-slate-500" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-slate-500" />
                <span>GitHub</span>
              </a>

              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-slate-500" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
                <div
                  aria-label="Profile avatar placeholder for Chakshu Shetty"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 to-blue-700 font-mono text-xl font-bold tracking-tight text-white shadow-sm"
                >
                  {PROFILE.initials}
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900 dark:text-white">{PROFILE.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    CSE (AI &amp; ML) · IIIT Nagpur
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400">
                    Product · Strategy · AI Systems
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {PROFILE.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-slate-200 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700"
                  >
                    <p className="font-mono text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                      {metric.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
