import gsap from 'gsap';
import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/portfolioData';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { Badge } from '../shared/Badge';
import { GitHubIcon, LinkedInIcon } from '../shared/BrandIcons';
import { WebGLBoundary } from '../three/WebGLBoundary';

const HeroCanvas = lazy(() => import('../three/HeroCanvas'));

function HeroFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(ellipse_at_75%_35%,rgba(34,211,238,0.22),transparent_50%),radial-gradient(ellipse_at_20%_25%,rgba(139,92,246,0.22),transparent_55%),linear-gradient(180deg,#060913_0%,#0b1120_100%)]"
    />
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglSupported = useWebGLSupport();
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
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-[#060913] py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 z-0">
        {webglSupported ? (
          <WebGLBoundary fallback={<HeroFallbackBackdrop />}>
            <Suspense fallback={<HeroFallbackBackdrop />}>
              <HeroCanvas />
            </Suspense>
          </WebGLBoundary>
        ) : (
          <HeroFallbackBackdrop />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060913]/35 via-transparent to-[#060913]" />
      </div>

      <div ref={containerRef} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="hero-stagger">
              <Badge variant="cyan">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{PROFILE.availability}</span>
              </Badge>
            </div>

            <h1 className="hero-stagger mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.03]">
              <span className="block">{PROFILE.name}</span>
              <span className="text-gradient-agency mt-2 block text-2xl font-bold sm:text-3xl lg:text-4xl">
                {PROFILE.headline}
              </span>
            </h1>

            <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={PROFILE.resumePath}
                download="Chakshu_Shetty_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/75 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-slate-900"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-5 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-white"
              >
                <span>Get in Touch</span>
              </Link>
            </div>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-6 font-mono text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-cyan-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-cyan-400" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="hero-stagger lg:col-span-5">
            <div className="glass-panel rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/35 bg-slate-900 shadow-lg sm:h-28 sm:w-28">
                  <img
                    src="/images/portrait.jpg"
                    alt="Chakshu Shetty"
                    className="h-full w-full object-cover object-[54%_12%] scale-125"
                    loading="eager"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-medium tracking-wider text-cyan-400 uppercase">
                    Verified Profile
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-white">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    CSE (AI &amp; ML) · IIIT Nagpur
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Elected Secretary, Training &amp; Placement Affairs
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {PROFILE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-800/80 bg-[#060913]/70 p-3.5"
                  >
                    <p className="font-display text-xl font-extrabold text-cyan-300 sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-100">{item.label}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{item.source}</p>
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
