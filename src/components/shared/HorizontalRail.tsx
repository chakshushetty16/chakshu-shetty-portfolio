import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useTabVisibility } from '../../hooks/useTabVisibility';

interface HorizontalRailProps {
  children: ReactNode;
  ariaLabel: string;
  hintText?: string;
  className?: string;
  /** Pixels per second for smooth automatic horizontal scroll */
  speed?: number;
  /** Seamlessly loop forward in a circular marquee (default true) */
  circular?: boolean;
  /** Duplicate track items even if a single pass fits inside the viewport */
  alwaysCircular?: boolean;
}

export function HorizontalRail({
  children,
  ariaLabel,
  hintText = 'Auto-scrolling · Hover or click to pause',
  className = '',
  speed = 42,
  circular = true,
  alwaysCircular = false,
}: HorizontalRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef<number>(0);
  const floatPosRef = useRef<number>(0);
  const directionRef = useRef<1 | -1>(1);
  const edgeDwellUntilRef = useRef<number>(0);
  const cooldownUntilRef = useRef<number>(0);
  const isInteractingRef = useRef<boolean>(false);

  const reducedMotion = usePrefersReducedMotion();
  const tabVisible = useTabVisibility();

  const [userPaused, setUserPaused] = useState<boolean>(false);
  const [hoverPaused, setHoverPaused] = useState<boolean>(false);
  const [canScroll, setCanScroll] = useState<boolean>(false);
  const [copyCount, setCopyCount] = useState<number>(1);

  // Measure first group width & viewport width to decide overflow and circular copies
  useEffect(() => {
    const el = railRef.current;
    const groupEl = firstGroupRef.current;
    if (!el || !groupEl) return;

    const updateLayout = () => {
      const groupWidth = groupEl.getBoundingClientRect().width;
      const viewWidth = el.clientWidth;
      loopWidthRef.current = groupWidth;

      if (groupWidth <= 0 || viewWidth <= 0) {
        setCopyCount(1);
        setCanScroll(false);
        return;
      }

      const overflowsNaturally = groupWidth > viewWidth + 4;

      if (circular && (overflowsNaturally || alwaysCircular)) {
        const neededCopies = Math.max(2, Math.ceil(viewWidth / groupWidth) + 1);
        setCopyCount(neededCopies);
        setCanScroll(true);
      } else {
        setCopyCount(1);
        setCanScroll(overflowsNaturally);
      }
    };

    updateLayout();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateLayout);
      return () => window.removeEventListener('resize', updateLayout);
    }

    const observer = new ResizeObserver(updateLayout);
    observer.observe(el);
    observer.observe(groupEl);
    return () => observer.disconnect();
  }, [children, circular, alwaysCircular]);

  // Smooth rAF auto-scroll (seamless circular loop when circular is enabled)
  useEffect(() => {
    const el = railRef.current;
    if (!el || !canScroll || reducedMotion || !tabVisible || userPaused || hoverPaused) {
      return;
    }

    let rafId = 0;
    let lastTimestamp: number | null = null;
    floatPosRef.current = el.scrollLeft;

    const tick = (now: number) => {
      if (lastTimestamp === null) {
        lastTimestamp = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Clamp delta time so tab switches or frame hiccups never cause jumps
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (isInteractingRef.current || now < cooldownUntilRef.current || now < edgeDwellUntilRef.current) {
        floatPosRef.current = el.scrollLeft;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      if (maxScroll <= 2) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Sync if external scroll occurred (e.g. scrollbar drag)
      if (Math.abs(el.scrollLeft - floatPosRef.current) > 3) {
        floatPosRef.current = el.scrollLeft;
      }

      const loopWidth = loopWidthRef.current;
      const canWrapCircularly = circular && copyCount >= 2 && loopWidth > 0 && maxScroll >= loopWidth - 2;

      if (canWrapCircularly) {
        floatPosRef.current += speed * dt;
        if (floatPosRef.current >= loopWidth) {
          floatPosRef.current -= loopWidth;
        }
        el.scrollLeft = floatPosRef.current;
      } else {
        floatPosRef.current += directionRef.current * speed * dt;

        if (floatPosRef.current >= maxScroll) {
          floatPosRef.current = maxScroll;
          directionRef.current = -1;
          edgeDwellUntilRef.current = now + 1300;
        } else if (floatPosRef.current <= 0) {
          floatPosRef.current = 0;
          directionRef.current = 1;
          edgeDwellUntilRef.current = now + 1300;
        }

        el.scrollLeft = floatPosRef.current;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [canScroll, reducedMotion, tabVisible, userPaused, hoverPaused, speed, circular, copyCount]);

  const pauseTemporarily = (ms: number) => {
    cooldownUntilRef.current = performance.now() + ms;
    if (railRef.current) {
      floatPosRef.current = railRef.current.scrollLeft;
    }
  };

  const scrollByAmount = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    pauseTemporarily(2800);

    const loopWidth = loopWidthRef.current;
    const rawStep = Math.max(280, Math.round(el.clientWidth * 0.65));
    const canWrapCircularly = circular && copyCount >= 2 && loopWidth > 0;

    if (canWrapCircularly) {
      const step = Math.min(rawStep, Math.max(120, Math.floor(loopWidth * 0.85)));
      if (direction === -1 && el.scrollLeft < step) {
        el.scrollLeft += loopWidth;
      } else if (direction === 1 && el.scrollLeft >= loopWidth) {
        el.scrollLeft -= loopWidth;
      }
      floatPosRef.current = el.scrollLeft;
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
      return;
    }

    directionRef.current = direction;
    el.scrollBy({ left: direction * rawStep, behavior: 'smooth' });
  };

  const isAutoActive = canScroll && !reducedMotion && !userPaused && !hoverPaused;

  return (
    <div
      className={className}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') {
          setHoverPaused(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'touch') {
          setHoverPaused(false);
          isInteractingRef.current = false;
          pauseTemporarily(600);
        }
      }}
      onClickCapture={() => {
        pauseTemporarily(2800);
      }}
      onFocusCapture={() => setHoverPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHoverPaused(false);
          pauseTemporarily(800);
        }
      }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase">
          {canScroll
            ? isAutoActive
              ? hintText
              : userPaused
                ? 'Auto-scroll paused · Click play to resume'
                : 'Paused while interacting'
            : 'All items visible'}
        </span>

        {canScroll ? (
          <div className="flex items-center gap-2">
            {!reducedMotion ? (
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                aria-pressed={userPaused}
                aria-label={userPaused ? `Resume ${ariaLabel} auto-scroll` : `Pause ${ariaLabel} auto-scroll`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-300/80 bg-white/90 px-3 font-mono text-[11px] font-semibold text-slate-700 shadow-xs transition-colors hover:border-blue-600 hover:text-blue-700"
              >
                {userPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span>{userPaused ? 'Play' : 'Pause'}</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label={`Scroll ${ariaLabel} left`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/90 text-slate-700 shadow-xs transition-colors hover:border-blue-600 hover:text-blue-700"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label={`Scroll ${ariaLabel} right`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/90 text-slate-700 shadow-xs transition-colors hover:border-blue-600 hover:text-blue-700"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>

      <div
        ref={railRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onPointerDown={() => {
          isInteractingRef.current = true;
          pauseTemporarily(3000);
        }}
        onPointerUp={() => {
          isInteractingRef.current = false;
          pauseTemporarily(2500);
        }}
        onTouchStart={() => {
          isInteractingRef.current = true;
          pauseTemporarily(3500);
        }}
        onTouchEnd={() => {
          isInteractingRef.current = false;
          pauseTemporarily(2500);
        }}
        onWheel={() => {
          pauseTemporarily(2400);
        }}
        className="h-scroll-rail flex overflow-x-auto pb-4 outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <div ref={firstGroupRef} className="flex shrink-0 gap-5 pr-5">
          {children}
        </div>
        {Array.from({ length: Math.max(0, copyCount - 1) }).map((_, copyIndex) => (
          <div key={copyIndex} aria-hidden="true" className="flex shrink-0 gap-5 pr-5">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
