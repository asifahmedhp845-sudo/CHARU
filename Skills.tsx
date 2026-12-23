import { SKILLS } from '@/data/portfolio';
import { useReveal } from '@/lib/useReveal';
import { SectionHeader } from '@/components/SectionHeader';

const TICKER = [...SKILLS.frontend, ...SKILLS.interactive3d];

export function Skills() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="section overflow-hidden !pb-0">
      <div className="container-page">
        <div data-reveal>
          <SectionHeader
            index="03"
            label="Skills & Technologies"
            title={
              <>
                Tools of the <em className="text-accent-ink">Craft</em>
              </>
            }
            intro="The technologies I work with today — a foundation I’m actively deepening through projects and experiments."
          />
        </div>

        <div data-reveal="0.1" className="mt-14 sm:mt-20">
          <SkillGroup
            label="Frontend"
            skills={SKILLS.frontend}
            note="Structure, style and application logic for the modern web."
          />
          <SkillGroup
            label="3D & Interactive Development"
            skills={SKILLS.interactive3d}
            note="Real-time 3D scenes, cameras and motion in the browser."
          />
        </div>
      </div>

      {/* Typography ticker */}
      <div data-reveal className="mt-20 border-t border-line-strong py-6" aria-hidden="true">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {/* Repeated so one copy is wider than large screens */}
              {[...TICKER, ...TICKER].map((skill, i) => (
                <span key={`${copy}-${i}`} className="flex items-center">
                  <span className="px-8 font-display text-3xl italic text-soft sm:text-4xl">
                    {skill}
                  </span>
                  <span className="h-1.5 w-1.5 bg-accent-soft" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillGroup({
  label,
  skills,
  note,
}: {
  label: string;
  skills: readonly string[];
  note: string;
}) {
  return (
    <div className="grid gap-6 border-t border-line-strong py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
      <div className="lg:col-span-3">
        <h3 className="section-label leading-relaxed">{label}</h3>
        <p className="mt-3 max-w-xs text-[13px] leading-6 text-body">{note}</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 self-start sm:grid-cols-3 lg:col-span-9 xl:grid-cols-5">
        {skills.map((skill, i) => (
          <li
            key={skill}
            className="panel flex min-h-[7.5rem] flex-col justify-between p-4 transition-colors duration-300 hover:border-accent"
          >
            <span className="font-mono text-[10px] text-accent-ink">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="font-display text-2xl text-ink sm:text-[1.75rem]">{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
