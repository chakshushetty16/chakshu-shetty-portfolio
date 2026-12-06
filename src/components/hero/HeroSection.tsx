import gsap from 'gsap';
import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/portfolioData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Magnetic } from '../animations/Magnetic';
import { Badge } from '../shared/Badge';
import { GitHubIcon, LinkedInIcon } from '../shared/BrandIcons';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center py-14 sm:py-24">
      <div ref={containerRef} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="hero-stagger">
              <Badge variant="cobalt">
                <Sparkles className="h-3.5 w-3.5 text-blue-700" />
                <span>{PROFILE.availability}</span>
              </Badge>
            </div>

            <h1 className="hero-stagger mt-6 font-display text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl lg:leading-[1.03]">
              <span className="block">{PROFILE.name}</span>
              <span className="mt-2 block bg-gradient-to-r from-blue-700 via-violet-700 to-cyan-700 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl lg:text-4xl">
                {PROFILE.headline}
              </span>
            </h1>

            <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:bg-blue-700"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.resumePath}
                  download="Chakshu_Shetty_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-5 py-3.5 text-sm font-semibold text-slate-900 shadow-xs backdrop-blur-md transition-all hover:border-blue-600 hover:text-blue-700"
                >
                  <Download className="h-4 w-4 text-blue-700" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>

              <Magnetic>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-[#f3efe8]/90 px-5 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all hover:border-violet-600 hover:text-violet-700"
                >
                  <span>Get in Touch</span>
                </Link>
              </Magnetic>
            </div>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-5 border-t border-slate-300/70 pt-6 font-mono text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-blue-700" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-blue-700" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-blue-700" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="hero-stagger lg:col-span-5">
            <div className="warm-card-elevated rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-slate-300/80 bg-white shadow-md sm:h-28 sm:w-28">
                  <img
                    src="/images/portrait.jpg"
                    alt="Chakshu Shetty"
                    className="h-full w-full scale-125 object-cover object-[54%_12%]"
                    loading="eager"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
                    Verified Profile
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-slate-950">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs font-medium text-slate-700">
                    CSE (AI &amp; ML) · IIIT Nagpur
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Secretary, Training &amp; Placement Affair (Elected)
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {PROFILE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-2xl border p-3.5 shadow-2xs ${
                      item.featured
                        ? 'col-span-2 border-blue-200 bg-gradient-to-br from-blue-50/85 via-white to-white'
                        : 'border-slate-200/90 bg-white/95'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-xl font-extrabold text-blue-700 sm:text-2xl">
                        {item.value}
                      </p>
                      {item.featured ? (
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-blue-700 uppercase">
                          Internship
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-900">{item.label}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{item.source}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
