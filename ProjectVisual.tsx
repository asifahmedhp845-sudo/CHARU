import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import type { Project } from '@/data/portfolio';

const BASE_URL = import.meta.env.BASE_URL;

const IMAGE_PATHS: Record<Project['id'], string> = {
  'number-mind': `${BASE_URL}images/projects/number-mind-premium.webp`,
  'apex-motors': `${BASE_URL}images/projects/apex-motors-premium.webp`,
  'neon-rush': `${BASE_URL}images/projects/neon-rush-premium.webp`,
  'sunset-coast-rider': `${BASE_URL}images/projects/sunset-coast-rider-premium.webp`,
};

/**
 * Project visual: uses the supplied premium cover artwork at the exact
 * filename for each project, otherwise falls back to the abstract composition.
 * These are presentation artworks, not claims of genuine gameplay screenshots.
 * Subtle scroll parallax and hover zoom (cards only).
 */
export function ProjectVisual({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = !imgFailed;
  const wrapRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const media = mediaRef.current;
    // The case study overlay has its own scroller, so parallax is cards only.
    if (detail || !wrap || !media || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { yPercent: -1.2 },
        {
          yPercent: 1.2,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );
    }, wrap);
    return () => ctx.revert();
  }, [detail]);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-[16/9] w-full overflow-hidden bg-mist"
      role="img"
      aria-label={
        hasImage
          ? `${project.title} concept artwork`
          : `Abstract visual composition for ${project.title}`
      }
    >
      {/*
        Slight bleed trims the rounded edges baked into the artwork. Parallax and
        hover zoom live on separate layers: both use transforms, and GSAP's inline
        style would otherwise override the hover class.
      */}
      <div ref={mediaRef} className="absolute inset-[-2%]">
        <div
          className={`h-full w-full ${
            detail
              ? ''
              : 'transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.015]'
          }`}
        >
        {hasImage ? (
          <img
            src={IMAGE_PATHS[project.id]}
            alt=""
            width={835}
            height={470}
            loading={detail ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <AbstractArt project={project} />
        )}
        </div>
      </div>
    </div>
  );
}

/** Fallback drawing if an artwork file is missing. */
function AbstractArt({ project }: { project: Project }) {
  const { motif } = project.visual;

  return (
    <div className="blueprint absolute inset-0 bg-surface">
      <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
        <g fill="none" stroke="var(--color-accent)" strokeWidth="1.2">
          {motif === 'grid' && <path d="M150 62h70v70h-70z M200 104h48v48h-48z" />}
          {motif === 'orb' && (
            <>
              <circle cx="200" cy="112" r="56" />
              <ellipse cx="200" cy="112" rx="96" ry="26" />
            </>
          )}
          {motif === 'road' && <path d="M192 70L90 225 M208 70L310 225 M200 82v18 M200 122v30 M200 176v49 M60 70h280" />}
          {motif === 'wave' && (
            <>
              <circle cx="200" cy="70" r="24" />
              <path d="M0 140C70 105 130 170 200 138S330 165 400 130 M0 170C80 138 150 200 220 168S340 190 400 162" />
            </>
          )}
        </g>
      </svg>
    </div>
  );
}
