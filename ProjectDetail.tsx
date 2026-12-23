import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import type { Project } from '@/data/portfolio';
import { ProjectVisual } from '@/components/ProjectVisual';
import { useDialogFocus } from '@/lib/useDialogFocus';

/**
 * Full-screen project detail experience. Opens with a GSAP-choreographed
 * transition, locks page scroll, closes via button or Escape and keeps
 * keyboard focus inside while open.
 */
export function ProjectDetail({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useDialogFocus(overlayRef, !!project, onClose);

  useEffect(() => {
    if (!project) return;
    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!overlay || !content) return;

    document.body.style.overflow = 'hidden';

    let ctx: gsap.Context | undefined;
    if (!prefersReducedMotion()) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          overlay,
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: 'power2.out' }
        );
        gsap.fromTo(
          content.querySelectorAll('[data-detail-stagger]'),
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.07,
            delay: 0.15,
            ease: 'power3.out',
          }
        );
      }, overlay);
    }

    return () => {
      document.body.style.overflow = '';
      ctx?.revert();
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      tabIndex={-1}
      className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-canvas"
    >
      <div className="sticky top-0 z-10 border-b border-line-strong bg-canvas">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
          <p className="section-label">
            {project.index} — {project.kind}
          </p>
          <button onClick={onClose} aria-label="Close case study" className="icon-button">
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div ref={contentRef} className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <h3
          data-detail-stagger
          className="font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl lg:text-7xl"
        >
          {project.title}
        </h3>

        <figure data-detail-stagger className="mt-10">
          <div className="panel p-2 sm:p-3">
            <ProjectVisual key={project.id} project={project} detail />
          </div>
          <figcaption className="meta mt-3">Concept artwork</figcaption>
        </figure>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-7">
            <DetailBlock title="The Objective" body={project.caseStudy.objective} />
            <DetailBlock title="Design Direction" body={project.caseStudy.direction} />
            <DetailBlock title="Development Process" body={project.caseStudy.process} />
            <DetailBlock title="Challenges & Learnings" body={project.caseStudy.learnings} />
          </div>
          <aside className="space-y-10 lg:col-span-5">
            <div data-detail-stagger>
              <h4 className="section-label">Technologies</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div data-detail-stagger>
              <h4 className="section-label">Key Features</h4>
              <ul className="mt-4 border-t border-line">
                {project.caseStudy.features.map((f) => (
                  <li key={f} className="border-b border-line py-3 text-[14px] text-body">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div data-detail-stagger>
              <h4 className="section-label">Status</h4>
              <p className="mt-3 flex items-center gap-3 text-[15px] text-ink">
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                {project.status}
              </p>
            </div>
            <p data-detail-stagger className="meta border-t border-line-strong pt-6 leading-relaxed">
              Concept project — presented as creative exploration, not a launched product.
            </p>
          </aside>
        </div>

        <div data-detail-stagger className="mt-16 flex justify-center border-t border-line-strong pt-10">
          <button onClick={onClose} className="btn-secondary">
            <X size={14} strokeWidth={1.5} />
            Back to all work
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailBlock({ title, body }: { title: string; body: string }) {
  return (
    <div data-detail-stagger>
      <h4 className="section-label">{title}</h4>
      <p className="mt-4 text-base leading-8 text-body">{body}</p>
    </div>
  );
}
