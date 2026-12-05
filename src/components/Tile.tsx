import type { PointerEvent, ReactNode } from 'react';

interface TileProps {
  id?: string;
  className?: string;
  ariaLabelledBy?: string;
  children: ReactNode;
}

/** Shared bento tile wrapper that tracks pointer coordinates for the hover spotlight. */
export function Tile({ id, className = '', ariaLabelledBy, children }: TileProps) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--y', `${event.clientY - rect.top}px`);
  };

  return (
    <article
      id={id}
      aria-labelledby={ariaLabelledBy}
      onPointerMove={handlePointerMove}
      className={`tile ${className}`.trim()}
    >
      {children}
    </article>
  );
}
