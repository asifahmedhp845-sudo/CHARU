import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Monogram } from '@/components/Monogram';
import { NAV_LINKS } from '@/data/navigation';
import { scrollToSection } from '@/lib/useReveal';
import { useDialogFocus } from '@/lib/useDialogFocus';

/** The section currently crossing the upper third of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current: string = NAV_LINKS[0].id;
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? NAV_LINKS[NAV_LINKS.length - 1].id : current);
    };
    // At most one layout read per frame.
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        onScroll();
      });
    };

    onScroll();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return active;
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const menuRef = useRef<HTMLDivElement>(null);

  useDialogFocus(menuRef, open, () => setOpen(false));

  // The mobile menu has no place on desktop widths (e.g. a rotated tablet).
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => desktop.matches && setOpen(false);
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // Wait for the mobile menu to unmount before scrolling
    window.setTimeout(() => scrollToSection(id), open ? 80 : 0);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="nav-surface mx-auto flex h-16 max-w-7xl items-center justify-between rounded-sm border border-line-strong pl-3 pr-2.5 shadow-[0_10px_30px_-18px_rgba(36,37,34,0.25)] sm:px-4">
          <button
            onClick={() => go('home')}
            className="group flex min-h-[44px] items-center gap-3"
            aria-label="Asif Ahmed — back to top"
          >
            <Monogram size={36} withFrame />
            <span className="meta transition-colors group-hover:text-ink">Asif Ahmed</span>
          </button>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => go(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative min-h-[44px] px-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:text-ink lg:px-4 ${
                    isActive ? 'text-ink' : 'text-body'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-2 left-3 right-3 h-px origin-left bg-accent-ink transition-transform duration-300 lg:left-4 lg:right-4 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setOpen(true)}
            className="icon-button md:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu size={18} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      {open && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-canvas"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between border-b border-line-strong px-6 py-4">
            <Monogram size={36} withFrame />
            <button
              onClick={() => setOpen(false)}
              className="icon-button"
              aria-label="Close menu"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-6 py-6">
            {NAV_LINKS.map((link, i) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                aria-current={active === link.id ? 'location' : undefined}
                className="flex items-baseline gap-5 border-b border-line py-4 text-left last:border-0"
              >
                <span className="font-mono text-[10px] text-accent-ink">0{i + 1}</span>
                <span className="font-display text-4xl text-ink">{link.label}</span>
                {active === link.id && (
                  <span aria-hidden="true" className="ml-auto h-px w-8 self-center bg-accent" />
                )}
              </button>
            ))}
          </nav>
          <div className="border-t border-line-strong px-6 py-6">
            <span className="section-label">Creative Developer &amp; Web Designer</span>
          </div>
        </div>
      )}
    </>
  );
}
