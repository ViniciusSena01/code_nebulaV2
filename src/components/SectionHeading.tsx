interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, kicker, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-14">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest uppercase text-[var(--text-muted)]">
        <span className="text-[var(--accent)] font-semibold">{index}</span>
        <span className="h-px w-8 bg-[var(--accent)] opacity-60" aria-hidden="true" />
        <span>{kicker}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.12] max-w-3xl text-[var(--text)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base sm:text-[1.05rem] leading-relaxed text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
