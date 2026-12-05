import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function Preloader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return window.sessionStorage.getItem('cs-warm-preloader') !== '1';
  });

  useEffect(() => {
    if (!visible || reducedMotion) return;
    window.sessionStorage.setItem('cs-warm-preloader', '1');
    const timer = window.setTimeout(() => setVisible(false), 850);
    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#faf8f5] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <p className="font-mono text-xs font-medium tracking-[0.26em] text-blue-700 uppercase">
              Portfolio · 2026
            </p>
            <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Chakshu Shetty
            </p>
            <div className="mx-auto mt-6 h-0.5 w-48 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
