import { PROCESS } from '@/data/portfolio';
import { useReveal } from '@/lib/useReveal';
import { SectionHeader } from '@/components/SectionHeader';

export function Process() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="section" aria-label="Creative process">
      <div className="container-page">
        <div data-reveal>
          <SectionHeader
            index="04"
            label="Creative Process"
            title={
              <>
                How I <em className="text-accent-ink">Approach</em> a Project
              </>
            }
            intro="A personal working rhythm I follow when bringing an idea to life — not a formal agency framework, just the way I think best."
          />
        </div>

        <ol className="mt-14 grid border-t border-ink sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((phase, i) => (
            <li
              key={phase.step}
              data-reveal={`${i * 0.12}`}
              className="border-b border-line-strong py-8 sm:px-6 sm:odd:border-r lg:border-r lg:py-10 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <span className="font-display text-6xl leading-none text-[#98794f]">{phase.step}</span>
              <h3 className="mt-10 font-display text-3xl font-medium text-ink">{phase.title}</h3>
              <p className="mt-3 max-w-xs text-[14px] leading-7 text-body">{phase.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
