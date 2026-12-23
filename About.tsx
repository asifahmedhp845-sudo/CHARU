import { Monogram } from '@/components/Monogram';
import { PROFILE } from '@/data/portfolio';
import { useReveal } from '@/lib/useReveal';
import { SectionHeader } from '@/components/SectionHeader';

export function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="section bg-mist">
      <div className="container-page">
        <div data-reveal>
          <SectionHeader index="02" label="About" title="A Little About Me" />
        </div>

        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Identity artwork */}
          <div data-reveal className="order-2 lg:order-1 lg:col-span-5">
            <div className="panel mx-auto max-w-md p-3">
              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-line">
                <div aria-hidden="true" className="absolute inset-0">
                  <div className="absolute left-1/2 top-0 h-full w-px bg-line" />
                  <div className="absolute left-0 top-1/2 h-px w-full bg-line" />
                  <div className="absolute left-1/2 top-1/2 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-soft" />
                  <div className="absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 border border-line-strong" />
                </div>
                <div className="relative bg-surface p-3">
                  <Monogram size={132} withFrame />
                </div>
                <span className="meta absolute bottom-4 left-4 bg-surface pr-2">
                  {PROFILE.education}
                </span>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7 lg:self-center">
            <div data-reveal="0.1">
              <p className="font-display text-3xl leading-[1.3] text-ink sm:text-4xl">
                I&rsquo;m Asif Ahmed, a creative developer and web designer interested in building
                modern websites, applications and interactive digital experiences.
              </p>
              <div className="lede mt-8 space-y-5">
                <p>
                  I enjoy exploring how technology and design can come together to create
                  meaningful and visually engaging digital products.
                </p>
                <p>
                  From web interfaces to interactive 3D experiments, I&rsquo;m continuously
                  learning, experimenting and developing my skills.
                </p>
              </div>
            </div>
            <dl data-reveal="0.2" className="mt-10 grid border-t border-line-strong sm:grid-cols-2">
              <div className="border-b border-line-strong py-5 sm:border-r sm:pr-6">
                <dt className="section-label">Currently</dt>
                <dd className="mt-2 text-[15px] text-ink">{PROFILE.education}</dd>
              </div>
              <div className="border-b border-line-strong py-5 sm:pl-6">
                <dt className="section-label">Focus</dt>
                <dd className="mt-2 text-[15px] text-ink">Web, Design &amp; Interactive 3D</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
