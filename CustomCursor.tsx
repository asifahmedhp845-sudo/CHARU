import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

/**
 * Desktop-only custom cursor: a small taupe dot that trails the pointer and
 * expands over interactive elements. Pointer-fine devices only, disabled for
 * reduced motion, never blocks clicks (pointer-events: none).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    if (!dot) return;

    gsap.set(dot, { xPercent: -50, yPercent: -50, scale: 1, autoAlpha: 0 });
    const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });

    // Only start a tween when the state changes, not on every mouse event.
    let visible = false;
    let interactive = false;
    let pressed = false;

    const paint = () =>
      gsap.to(dot, {
        scale: pressed ? 0.8 : interactive ? 2.4 : 1,
        autoAlpha: !visible ? 0 : interactive ? 0.55 : 1,
        duration: 0.25,
        overwrite: 'auto',
      });

    const onMove = (e: MouseEvent) => {
      // Appear under the pointer instead of flying in from the corner.
      if (!visible) gsap.set(dot, { x: e.clientX, y: e.clientY });
      xTo(e.clientX);
      yTo(e.clientY);

      const over = !!(e.target as Element | null)?.closest(
        'a, button, [role="button"], input, textarea, [data-cursor]'
      );
      if (visible && over === interactive) return;
      visible = true;
      interactive = over;
      paint();
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
      paint();
    };
    const onDown = () => {
      pressed = true;
      paint();
    };
    const onUp = () => {
      pressed = false;
      paint();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] h-3 w-3 rounded-full bg-accent-ink"
      style={{ willChange: 'transform' }}
    />
  );
}
