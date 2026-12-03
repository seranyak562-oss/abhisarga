import { ArrowUpRight } from 'lucide-react';
import { MARQUEE_MARKETS } from '../data/abhisargaSiteData';
import { ParallaxFrame, WordScrubStatement } from '../components/site/ScrollMotionPrimitives';

interface MarqueePageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (scope?: string) => void;
}

export function MarqueePage({ onNavigate, onOpenInquiry }: MarqueePageProps) {
  return (
    <div className="bg-[#111110] text-[#E0E0E0]">
      {/* 1. Fullscreen By-Invitation Hero */}
      <section className="relative flex min-h-[88vh] flex-col justify-end overflow-hidden">
        <img
          src="https://images.pexels.com/photos/17374706/pexels-photo-17374706.jpeg"
          alt="Abhisarga Marquee Properties flagship estate"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/60" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-28 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-white/75">
            By Invitation Only · Starting at 100M USD
          </p>
          <h1
            className="mt-4 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 6.5rem)', lineHeight: 0.94 }}
          >
            Marquee Properties
          </h1>
          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/85 sm:text-lg">
            &ldquo;Abhisarga was ideated to be the most niche real estate player in the country,
            towards which we strive with every project.&rdquo;
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenInquiry('Marquee Private Participation')}
              className="border border-white/40 bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] hover:bg-[#E0E0E0] cursor-pointer"
            >
              Request Private Invitation
            </button>
            <a
              href="/projects/marquee"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects/marquee');
              }}
              className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-white hover:bg-white hover:text-[#141414]"
            >
              <span>View Portfolio Dossier</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Word-Scrub Manifesto */}
      <section className="border-b border-white/10 px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/55">
            Exclusive Concept Developments
          </p>
          <WordScrubStatement
            text="THE WORLD-CLASS SELECTION OF HIGH STATURE ASSETS ACROSS SIX CAPITALS"
            className="mt-6 font-display text-3xl font-extrabold uppercase tracking-[-0.025em] text-white sm:text-5xl leading-[1.04]"
          />
        </div>
      </section>

      {/* 3. Asymmetrical Editorial Split + 6 Global Markets */}
      <section className="px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
                Niche Philosophy
              </p>
              <h2
                className="mt-3 font-display font-extrabold uppercase tracking-[-0.02em] text-white"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1 }}
              >
                &ldquo;Niche.&rdquo;
              </h2>
              <p className="mt-4 font-sans text-base leading-relaxed text-[#E0E0E0]/80">
                Curated ultra-prime residential and trophy commercial opportunities restricted to a
                select circle of private principals and family offices.
              </p>
            </div>

            <ParallaxFrame
              src="https://cdn.prod.website-files.com/6943babac483cf456001ae48/6954c3887d233119d2ae34b8_buzttz-degcft.jpeg"
              alt="Abhisarga Marquee Concept Architecture"
              aspectClass="aspect-[4/5]"
              yRange={[-24, 24]}
              fallbackTitle="Marquee Estate"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
              Global Concept Portfolio
            </p>
            <ul className="mt-6 divide-y divide-white/12 border-y border-white/12">
              {MARQUEE_MARKETS.map((m, idx) => (
                <li
                  key={m.city}
                  className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-white/45">
                      {`0${idx + 1}`}
                    </span>
                    <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                      {m.city}
                    </span>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/85">
                      {m.descriptor}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                      {m.region}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
