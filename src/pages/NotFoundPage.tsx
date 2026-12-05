import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#faf8f5]/45 px-4 py-20 text-center backdrop-blur-xs">
      <div className="warm-card-elevated max-w-lg rounded-3xl p-8 sm:p-10">
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-950">Lost in Orbit</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The page you requested does not exist or has moved. Return home or explore the Campus 2.0 case study.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back Home</span>
          </Link>
          <Link
            to="/projects/campus-2-prodcon"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 hover:border-blue-600"
          >
            <span>View Campus 2.0</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
