import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ARCHITECTURE_DISCIPLINES } from '../data/abhisargaSiteData';
import { ParallaxFrame, WordScrubStatement } from '../components/site/ScrollMotionPrimitives';

interface ArchitecturePageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (scope?: string) => void;
}

const ARCH_GALLERY = [
  {
    src: 'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f66dc8ff20e759a9bb_architecture%20main.jpg',
    caption: 'Architecture Main Facade Study',
  },
  {
    src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=90&w=2400',
    caption: 'Spatial Massing & Architectural Detailing',
  },
  {
    src: 'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f6cc47d88115513794_architecture2.jpg',
    caption: 'Daylight, Sustainability & Proportion',
  },
  {
    src: 'https://cdn.prod.website-files.com/6943babac483cf456001ae48/6953b8f6bbe6ace46cec6e18_architecture3.jpg',
    caption: 'Material & Building Technology',
  },
];

export function ArchitecturePage({ onNavigate, onOpenInquiry }: ArchitecturePageProps) {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_DISCIPLINES[0].id);
  const activeItem =
    ARCHITECTURE_DISCIPLINES.find((d) => d.id === selectedId) ?? ARCHITECTURE_DISCIPLINES[0];

  return (
    <div className="bg-[#E0E0E0] text-[#2D2A2A]">
      {/* 1. Architecture Hero */}
      <section className="relative flex min-h-[86vh] flex-col justify-end overflow-hidden bg-[#121211] text-white">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=90&w=2400"
          alt="Abhisarga Architecture studio skyline elevation"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/55" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-28 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/75">
            &ldquo;From Concept to Delivery&rdquo;
          </p>
          <h1
            className="mt-4 font-display font-extrabold uppercase tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.75rem, 6.8vw, 6.25rem)', lineHeight: 0.94 }}
          >
            Architecture
          </h1>
          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/85 sm:text-lg">
            Creative and technical personnel breathe life into each of its projects—guiding ideas
            from conceptual spark through built permanence.
          </p>
        </div>
      </section>

      {/* 2. Word Scrub Editorial Bridge */}
      <section className="border-b border-[#2D2A2A]/15 px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
            Architectural Authorship
          </p>
          <WordScrubStatement
            text="INTEGRATING IDEATION SUSTAINABILITY DIGITAL DESIGN AND LANDSCAPE ARCHITECTURE"
            className="mt-6 font-display text-3xl font-extrabold uppercase tracking-[-0.025em] text-[#2D2A2A] sm:text-5xl leading-[1.04]"
          />
        </div>
      </section>

      {/* 3. YoDezeen "WE DO" Style Technical Expertise Selector (7 Disciplines) */}
      <section className="bg-[#181716] px-6 py-24 text-[#E0E0E0] lg:px-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
              Technical Expertise
            </p>
            <h2
              className="mt-3 font-display font-extrabold uppercase tracking-[-0.02em] text-white"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Seven Core Disciplines
            </h2>

            <div className="mt-8 overflow-hidden bg-[#242322]">
              <motion.img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.45, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="border-t border-white/10 p-6">
                <span className="font-mono text-xs text-white/55">{activeItem.index}</span>
                <h3 className="mt-1 font-display text-xl font-bold uppercase text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#E0E0E0]/80">
                  {activeItem.description}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(`Architecture — ${activeItem.title}`)}
                  className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white underline underline-offset-4 hover:opacity-75 cursor-pointer"
                >
                  <span>Commission This Discipline</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <ul className="divide-y divide-white/12 border-y border-white/12">
              {ARCHITECTURE_DISCIPLINES.map((disc) => {
                const isActive = disc.id === selectedId;
                return (
                  <li key={disc.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(disc.id)}
                      onMouseEnter={() => setSelectedId(disc.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tabular-nums text-white/45">
                          {disc.index}
                        </span>
                        <span
                          className={`font-display text-xl font-bold uppercase tracking-tight transition-colors sm:text-2xl ${
                            isActive ? 'text-white' : 'text-white/50 hover:text-white/85'
                          }`}
                        >
                          {disc.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-opacity ${
                          isActive ? 'opacity-100 text-white' : 'opacity-30'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Blueprints & Gallery */}
      <section className="px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2D2A2A]/15 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                Blueprints &amp; Gallery
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight">
                Architectural Studies
              </h2>
            </div>
            <a
              href="/design"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/design');
              }}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#2D2A2A] underline underline-offset-4 hover:opacity-70"
            >
              <span>Continue to Design Studio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ARCH_GALLERY.map((item) => (
              <figure key={item.src}>
                <ParallaxFrame
                  src={item.src}
                  alt={item.caption}
                  aspectClass="aspect-[16/10]"
                  yRange={[-20, 20]}
                  fallbackTitle={item.caption}
                />
                <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[#2D2A2A]/70">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
