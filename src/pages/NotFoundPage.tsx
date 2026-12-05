import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#060913] px-4 py-20 text-center">
      <div className="glass-panel max-w-lg rounded-3xl p-8 sm:p-10">
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-white">Lost in Orbit</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          The page you requested does not exist or has moved. Return home or explore the Campus 2.0 case study.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-bold text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back Home</span>
          </Link>
          <Link
            to="/projects/campus-2-prodcon"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white"
          >
            <span>View Campus 2.0</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
