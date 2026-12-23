import type { ReactNode } from 'react';

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
};

/** Drawing-sheet header: index and label in the margin, title on the grid. */
export function SectionHeader({ index, label, title, intro }: SectionHeaderProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
      <div className="flex items-center gap-4 lg:col-span-3 lg:self-start lg:pt-3">
        <span className="font-mono text-[11px] text-accent-ink">{index}</span>
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        <span className="section-label">{label}</span>
      </div>
      <div className="lg:col-span-9">
        <h2 className="max-w-3xl font-display text-[2.6rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {intro && <p className="lede mt-6 max-w-xl">{intro}</p>}
      </div>
    </div>
  );
}
