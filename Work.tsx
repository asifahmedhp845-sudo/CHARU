import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type Project } from '@/data/portfolio';
import { useReveal } from '@/lib/useReveal';
import { SectionHeader } from '@/components/SectionHeader';
import { ProjectVisual } from '@/components/ProjectVisual';
import { ProjectDetail } from '@/components/ProjectDetail';

export function Work() {
  const ref = useReveal<HTMLElement>();
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" ref={ref} className="section">
      <div className="container-page">
        <div data-reveal>
          <SectionHeader
            index="01"
            label="Selected Work"
            title={
              <>
                Concepts &amp; <em className="text-accent-ink">Experiments</em>
              </>
            }
            intro="A selection of personal projects and design concepts — each one a study in a different corner of digital craft, presented honestly as work in progress."
          />
        </div>

        {/* Each panel is self-contained so a later phase can turn this track horizontal. */}
        <div data-project-track className="mt-16 space-y-20 sm:mt-24 lg:space-y-32">
          {PROJECTS.map((project, i) => (
            <Showcase
              key={project.id}
              project={project}
              layout={LAYOUTS[i % LAYOUTS.length]}
              onOpen={() => setActive(project)}
            />
          ))}
        </div>
      </div>

      <ProjectDetail project={active} onClose={() => setActive(null)} />
    </section>
  );
}

/** Asymmetric compositions on a 12-column grid (desktop); stacked below that. */
const LAYOUTS = [
  { visual: 'lg:col-span-8', copy: 'lg:col-span-4' },
  { visual: 'lg:col-span-7 lg:col-start-6 lg:row-start-1', copy: 'lg:col-span-4 lg:col-start-1 lg:row-start-1' },
  { visual: 'lg:col-span-9', copy: 'lg:col-span-3' },
  { visual: 'lg:col-span-7 lg:col-start-6 lg:row-start-1', copy: 'lg:col-span-4 lg:col-start-1 lg:row-start-1' },
];

function Showcase({
  project,
  layout,
  onOpen,
}: {
  project: Project;
  layout: (typeof LAYOUTS)[number];
  onOpen: () => void;
}) {
  return (
    <article data-reveal data-project-panel className="group">
      <header className="flex items-baseline gap-4 border-t border-line-strong pt-4 sm:gap-6">
        <span className="font-display text-4xl leading-none text-ink sm:text-5xl">
          {project.index}
        </span>
        <div className="flex flex-1 flex-col gap-1.5 sm:flex-row sm:justify-between sm:gap-4">
          <span className="meta">{project.kind}</span>
          <span className="meta flex items-center gap-2">
            <span className="h-1.5 w-1.5 flex-none bg-accent" aria-hidden="true" />
            {project.status}
          </span>
        </div>
      </header>

      <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-8">
        <figure className={layout.visual}>
          <button
            onClick={onOpen}
            className="panel block w-full p-2 text-left transition-colors hover:border-accent sm:p-3"
            aria-label={`Open case study: ${project.title}`}
          >
            <ProjectVisual project={project} />
          </button>
          <figcaption className="meta mt-3">Concept artwork</figcaption>
        </figure>

        <div className={`${layout.copy} lg:pb-8`}>
          <h3 className="font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            {project.title}
          </h3>
          <p className="lede mt-4 max-w-lg">{project.shortDescription}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
          <button onClick={onOpen} className="btn-secondary mt-7">
            Case Study
            <ArrowUpRight size={13} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </article>
  );
}
