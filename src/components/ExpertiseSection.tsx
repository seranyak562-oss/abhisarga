import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { EXPERTISE_DISCIPLINES, type ExpertiseDiscipline } from '../data/abhisargaData';
import { EditorialImage } from './EditorialImage';

interface ExpertiseSectionProps {
  onInquireDiscipline: (disciplineName: string) => void;
}

export function ExpertiseSection({ onInquireDiscipline }: ExpertiseSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(EXPERTISE_DISCIPLINES[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });
  const plateParallaxY = useTransform(smoothScroll, [0, 1], [34, -34]);
  const plateImageScale = useTransform(smoothScroll, [0, 0.5, 1], [1.1, 1.03, 1.0]);

  const activeDiscipline: ExpertiseDiscipline =
    EXPERTISE_DISCIPLINES.find((d) => d.id === selectedId) ?? EXPERTISE_DISCIPLINES[0];

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="scroll-mt-20 overflow-x-clip border-t border-[#2D2A2A]/15 bg-[#E0E0E0] py-20 text-[#2D2A2A] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* YoDezeen WE DO monumental typographic header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#2D2A2A]/65">
              Our Expertise · A Complete Ecosystem
            </p>
            <h2
              className="mt-3 font-display font-extrabold uppercase tracking-[-0.04em] text-[#2D2A2A]"
              style={{ fontSize: 'clamp(3.75rem, 10vw, 9rem)', lineHeight: 0.88 }}
            >
              WE DO
            </h2>
          </div>

          <p className="max-w-md font-sans text-[15px] leading-relaxed text-[#2D2A2A]/80 sm:text-base">
            Seven interconnected disciplines forming one complete ecosystem of all that is fine and grand—executed with research, restraint, and precision.
          </p>
        </div>

        {/* 12-column Interactive Discipline Selector + Parallax Visual Plate */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Left: 7-row Architectural Discipline List */}
          <div className="lg:col-span-6">
            <ul className="divide-y divide-[#2D2A2A]/15 border-y border-[#2D2A2A]/15">
              {EXPERTISE_DISCIPLINES.map((discipline) => {
                const isActive = discipline.id === activeDiscipline.id;
                return (
                  <li key={discipline.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(discipline.id)}
                      onMouseEnter={() => setSelectedId(discipline.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A] ${
                        isActive ? 'text-[#2D2A2A]' : 'text-[#2D2A2A]/50 hover:text-[#2D2A2A]'
                      }`}
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs tabular-nums tracking-[0.16em]">
                          {discipline.index}
                        </span>
                        <span
                          className={`font-display text-2xl uppercase tracking-[-0.02em] transition-transform duration-200 ease-arch sm:text-3xl ${
                            isActive ? 'font-bold translate-x-1.5' : 'font-semibold'
                          }`}
                        >
                          {discipline.name}
                        </span>
                      </div>

                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] whitespace-nowrap shrink-0">
                        {isActive ? 'Selected' : 'Explore'}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Active Discipline Visual Plate with Image Motion */}
          <motion.div
            style={{ y: plateParallaxY }}
            className="flex flex-col justify-between border border-[#2D2A2A]/15 bg-[#D6D6D3] p-6 will-change-transform lg:col-span-6 lg:p-8"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1F1E1D]">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={activeDiscipline.id}
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <motion.div
                      style={{ scale: plateImageScale }}
                      className="h-full w-full will-change-transform"
                    >
                      <EditorialImage
                        src={activeDiscipline.image}
                        alt={activeDiscipline.alt}
                        fallbackLabel={activeDiscipline.name}
                        fallbackSublabel={`Discipline ${activeDiscipline.index}`}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#2D2A2A]/70">
                  {activeDiscipline.index} · {activeDiscipline.tagline}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-[#2D2A2A] sm:text-3xl">
                {activeDiscipline.name}
              </h3>

              <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#2D2A2A]/85">
                {activeDiscipline.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-[#2D2A2A]/75">
                {activeDiscipline.deliverables.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#2D2A2A]/15 pt-5">
              <button
                type="button"
                onClick={() => onInquireDiscipline(activeDiscipline.name)}
                className="inline-flex items-center gap-2 bg-[#2D2A2A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#E0E0E0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#151414] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A]"
              >
                <span>Commission {activeDiscipline.name}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
