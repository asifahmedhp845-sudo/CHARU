import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';

/**
 * GSAP-powered scroll reveals. Elements opt in with `data-reveal`
 * (optional value = delay in seconds). Content stays visible by default —
 * the hidden state is only applied when JS, GSAP and full motion are all
 * available, so a failed animation never hides content.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (els.length === 0) return;

    const ctx = gsap.context(() => {
      // opacity, not autoAlpha: visibility:hidden would remove not-yet-revealed
      // links and fields from the keyboard tab order.
      gsap.set(els, { opacity: 0, y: 40 });
      els.forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          delay: parseFloat(el.dataset.reveal || '0'),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }, root);

    // Web fonts change text height, which moves every trigger position.
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    return () => {
      alive = false;
      ctx.revert();
    };
  }, []);

  return ref;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}
