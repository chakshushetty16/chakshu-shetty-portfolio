import { motion } from 'framer-motion';
import { lazy, Suspense, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { WebGLBoundary } from '../three/WebGLBoundary';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

const GlobalScene3D = lazy(() => import('../three/HeroCanvas'));

function WarmFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(ellipse_at_75%_35%,rgba(8,145,178,0.12),transparent_50%),radial-gradient(ellipse_at_20%_25%,rgba(109,40,217,0.10),transparent_55%),linear-gradient(180deg,#faf8f5_0%,#f3efe8_100%)]"
    />
  );
}

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  const webglSupported = useWebGLSupport();
  const location = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col bg-[#faf8f5] text-slate-900">
      {/* Persistent interactive 3D WebGL stage across every page */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {webglSupported ? (
          <WebGLBoundary fallback={<WarmFallbackBackdrop />}>
            <Suspense fallback={<WarmFallbackBackdrop />}>
              <GlobalScene3D routeKey={location.pathname} />
            </Suspense>
          </WebGLBoundary>
        ) : (
          <WarmFallbackBackdrop />
        )}
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <motion.main
        key={location.pathname}
        id="main-content"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: 'easeOut' }}
        className="relative z-10 flex-1 pt-16"
      >
        {children}
      </motion.main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
