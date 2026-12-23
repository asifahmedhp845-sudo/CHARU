import { Navigation } from '@/components/Navigation';
import { CustomCursor } from '@/components/CustomCursor';
import { Hero } from '@/components/Hero';
import { Work } from '@/components/Work';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Process } from '@/components/Process';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-canvas">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-ink focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:text-canvas"
      >
        Skip to work
      </a>
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <Work />
        <About />
        <Skills />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
