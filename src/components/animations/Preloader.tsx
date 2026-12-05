import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function Preloader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return window.sessionStorage.getItem('cs-preloader-shown') !== '1';
  });

  useEffect(() => {
    if (!visible || reducedMotion) return;
    window.sessionStorage.setItem('cs-preloader-shown', '1');
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060913] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <p className="font-mono text-xs tracking-[0.28em] text-cyan-400 uppercase">
              Portfolio · 2026
            </p>
            <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Chakshu Shetty
            </p>
            <div className="mx-auto mt-6 h-0.5 w-48 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.75, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
