interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}

export function SectionHeader({ eyebrow, title, description, light = false }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl">
      <p
        className={`font-mono text-xs font-medium tracking-[0.2em] uppercase ${
          light ? 'text-blue-700' : 'text-cyan-400'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem] ${
          light ? 'text-slate-950' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-lg ${
            light ? 'text-slate-600' : 'text-slate-400'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
