import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { Monogram } from '@/components/Monogram';
import { PROFILE } from '@/data/portfolio';
import { scrollToSection } from '@/lib/useReveal';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // GSAP-choreographed entrance; content stays visible if
  // JS/GSAP/reduced-motion path is taken.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.fromTo('[data-hero="label"]', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.1)
        .fromTo(
          '[data-hero="name"] .hero-line > span',
          { yPercent: 115 },
          { yPercent: 0, duration: 1.2, stagger: 0.12 },
          0.2
        )
        .fromTo('[data-hero="stage"]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.1 }, 0.35)
        .fromTo('[data-hero="headline"]', { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.65)
        .fromTo('[data-hero="desc"]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.8)
        .fromTo(
          '[data-hero="cta"] > *',
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 },
          0.9
        )
        .fromTo('[data-hero="foot"]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.05);

      // Restrained depth: only the geometry plate drifts on scroll.
      gsap.to('[data-hero="plate"]', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 1 },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col overflow-hidden pt-24 sm:pt-28"
    >
      <div className="container-page flex flex-1 flex-col">
        {/* Title block */}
        <div
          data-hero="label"
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line-strong py-4"
        >
          <p className="section-label">{PROFILE.role}</p>
          <p className="meta">{PROFILE.education}</p>
        </div>

        <div className="grid flex-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center py-10 lg:col-span-8 lg:border-r lg:border-line lg:py-8 lg:pr-10">
            <h1
              data-hero="name"
              aria-label={PROFILE.name}
              className="font-display font-medium uppercase leading-[0.86] tracking-[-0.015em] text-ink"
            >
              <span aria-hidden="true" className="hero-line">
                <span className="text-[clamp(4.5rem,min(13.5vw,18vh),11.5rem)]">Asif</span>
              </span>
              <span aria-hidden="true" className="hero-line">
                <span className="pl-[0.45em] text-[clamp(4.5rem,min(13.5vw,18vh),11.5rem)]">
                  Ahmed
                </span>
              </span>
            </h1>

            <div className="mt-8 grid gap-6 border-t border-line pt-8 md:grid-cols-[2fr_3fr] md:gap-8 lg:grid-cols-1 xl:grid-cols-[2fr_3fr]">
              <p
                data-hero="headline"
                className="max-w-md font-display text-3xl leading-[1.15] text-ink sm:text-4xl"
              >
                Building Digital Experiences That Feel{' '}
                <em className="text-accent-ink">Different.</em>
              </p>
              <div>
                <p data-hero="desc" className="lede max-w-md">
                  I&rsquo;m a creative developer and web designer exploring the intersection of
                  technology, design and interactive experiences.
                </p>
                <div data-hero="cta" className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>button]:px-5">
                  <button onClick={() => scrollToSection('work')} className="btn-primary">
                    Explore My Work
                    <ArrowDown size={13} strokeWidth={1.5} />
                  </button>
                  <button onClick={() => scrollToSection('contact')} className="btn-secondary">
                    Let&rsquo;s Connect
                    <ArrowUpRight size={13} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Identity plate — the mount point for the Phase 02 3D hero */}
          <div data-hero="stage" className="pb-10 lg:col-span-4 lg:py-8 lg:pl-10">
            <HeroPlate />
          </div>
        </div>

        <div
          data-hero="foot"
          className="flex items-center justify-between border-t border-line-strong py-4"
        >
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="relative h-9 w-px overflow-hidden bg-line-strong">
              <span className="scroll-drip absolute inset-0 bg-ink" />
            </span>
            <span className="meta">Scroll to explore</span>
          </div>
          <button
            onClick={() => scrollToSection('work')}
            aria-label="Scroll to work"
            className="icon-button"
          >
            <ArrowDown size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}

/** Drafted geometry around the monogram: arch, axes and measured circle. */
function HeroPlate() {
  return (
    <div
      aria-hidden="true"
      className="panel relative h-72 overflow-hidden sm:h-96 lg:h-full lg:min-h-[26rem]"
    >
      <div className="blueprint absolute inset-0 opacity-60" />
      <div data-hero="plate" className="absolute inset-0">
        <svg viewBox="0 0 320 440" preserveAspectRatio="xMidYMid meet" className="h-full w-full p-5">
          <g fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke">
            <path d="M60 390 V180 A100 100 0 0 1 260 180 V390" fill="var(--color-surface-alt)" stroke="var(--color-border-strong)" />
            <path d="M80 390 V180 A80 80 0 0 1 240 180 V390" stroke="var(--color-accent-soft)" />
            <circle cx="160" cy="180" r="128" stroke="var(--color-accent-soft)" strokeDasharray="2 5" />
            <path d="M160 24 V416 M16 180 H304" stroke="var(--color-border-strong)" />
            <path d="M24 390 H296" stroke="var(--color-text)" />
            <path d="M60 402 V414 M260 402 V414 M60 408 H260" stroke="var(--color-accent)" />
          </g>
          {/* Monogram centred on the drawing's axes (160, 180) */}
          <rect x="112" y="132" width="96" height="96" fill="var(--color-surface)" />
          <g transform="translate(118 138)">
            <Monogram size={84} withFrame />
          </g>
        </svg>
      </div>
      <span className="meta absolute left-4 top-4">AS / 01</span>
    </div>
  );
}
