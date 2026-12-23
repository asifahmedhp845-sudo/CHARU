import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { Monogram } from '@/components/Monogram';
import { PROFILE } from '@/data/portfolio';
import { NAV_LINKS } from '@/data/navigation';
import { scrollToSection } from '@/lib/useReveal';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-strong bg-canvas pt-16">
      <div className="container-page">
        <div className="grid gap-10 pb-12 md:grid-cols-12 md:items-start">
          <div className="flex items-center gap-4 md:col-span-5">
            <Monogram size={52} withFrame />
            <div>
              <p className="font-display text-3xl text-ink">Asif Ahmed</p>
              <p className="meta mt-1">Creative Developer &amp; Web Designer</p>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button onClick={() => scrollToSection(link.id)} className="text-link">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-3 md:col-span-3 md:justify-end">
            <a href={`mailto:${PROFILE.email}`} aria-label="Email Asif Ahmed" className="icon-button">
              <Mail size={16} strokeWidth={1.5} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asif Ahmed on GitHub"
              className="icon-button"
            >
              <Github size={16} strokeWidth={1.5} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asif Ahmed on LinkedIn"
              className="icon-button"
            >
              <Linkedin size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line py-6">
          <p className="meta leading-relaxed">© {year} Asif Ahmed — Designed &amp; built with intent</p>
          <button
            onClick={() => scrollToSection('home')}
            className="icon-button"
            aria-label="Return to top"
          >
            <ArrowUp size={14} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
