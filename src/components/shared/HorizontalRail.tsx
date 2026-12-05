import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type ReactNode, useRef } from 'react';

interface HorizontalRailProps {
  children: ReactNode;
  ariaLabel: string;
  hintText?: string;
  className?: string;
}

export function HorizontalRail({
  children,
  ariaLabel,
  hintText = 'Scroll or drag horizontally',
  className = '',
}: HorizontalRailProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.68));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div className={className}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase">
          {hintText}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label={`Scroll ${ariaLabel} left`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/85 text-slate-700 shadow-xs transition-colors hover:border-blue-600 hover:text-blue-700"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label={`Scroll ${ariaLabel} right`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-white/85 text-slate-700 shadow-xs transition-colors hover:border-blue-600 hover:text-blue-700"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        className="h-scroll-rail flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        {children}
      </div>
    </div>
  );
}
