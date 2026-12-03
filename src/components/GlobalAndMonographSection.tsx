import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { GLOBAL_FOOTPRINT } from '../data/abhisargaData';

interface GlobalAndMonographSectionProps {
  onOpenConsultation: (scope?: string) => void;
}

const LONGITUDE_MARKS = ['180°', '120°', '60°', '0°', '60°', '120°', '180°'];

export function GlobalAndMonographSection({
  onOpenConsultation,
}: GlobalAndMonographSectionProps) {
  const globalRef = useRef<HTMLElement | null>(null);
  const bookRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: globalProgressRaw } = useScroll({
    target: globalRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: bookProgressRaw } = useScroll({
    target: bookRef,
    offset: ['start end', 'end start'],
  });

  const globalProgress = useSpring(globalProgressRaw, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const bookProgress = useSpring(bookProgressRaw, {
    stiffness: 85,
    damping: 22,
    restDelta: 0.001,
  });

  // YoDezeen horizontal counter-sliding headline lines on scroll
  const lineOneX = useTransform(globalProgress, [0, 1], [-70, 70]);
  const lineTwoX = useTransform(globalProgress, [0, 1], [70, -70]);

  // YoDezeen Monograph 3D tilt, perspective swing & float on scroll
  const bookRotateZ = useTransform(bookProgress, [0, 0.5, 1], [-9, -2, 5]);
  const bookRotateY = useTransform(bookProgress, [0, 0.5, 1], [14, 4, -10]);
  const bookRotateX = useTransform(bookProgress, [0, 0.5, 1], [8, 2, -4]);
  const bookY = useTransform(bookProgress, [0, 1], [44, -36]);
  const monographTitleScale = useTransform(bookProgress, [0, 0.5, 1], [0.92, 1, 1.04]);

  return (
    <>
      {/* Global Coordinate Map Grid Section (YoDezeen .map clone) */}
      <section
        ref={globalRef}
        id="global"
        className="scroll-mt-20 relative overflow-hidden border-t border-[#2D2A2A]/15 bg-[#E0E0E0] py-24 text-[#2D2A2A] lg:py-32"
      >
        {/* Subtle Architectural Grid Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto grid max-w-[1440px] grid-cols-6 px-6 lg:px-12"
        >
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="border-r border-[#2D2A2A]/[0.07] first:border-l" />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mx-auto max-w-5xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#2D2A2A]/65">
              Global Capitals Footprint
            </p>
            <h2
              className="mt-4 font-display font-extrabold uppercase tracking-[-0.03em] text-[#2D2A2A]"
              style={{ fontSize: 'clamp(2.25rem, 5.2vw, 5rem)', lineHeight: 0.98 }}
            >
              <motion.span
                style={{ x: lineOneX }}
                className="block will-change-transform"
              >
                EVOLVED LANDMARKS
              </motion.span>
              <motion.span
                style={{ x: lineTwoX }}
                className="block will-change-transform"
              >
                ACROSS GLOBAL CAPITALS
              </motion.span>
            </h2>
          </div>

          {/* Unboxed Global Cities List */}
          <div className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center font-sans text-sm font-medium tracking-[0.04em] text-[#2D2A2A]/85 sm:text-base">
            {GLOBAL_FOOTPRINT.map((city, idx) => (
              <span key={city} className="inline-flex items-center gap-4">
                {idx > 0 && (
                  <span className="text-[#2D2A2A]/30" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>{city}</span>
              </span>
            ))}
          </div>

          {/* YoDezeen Longitude Coordinate Ruler */}
          <div className="mt-16 flex items-center justify-between border-t border-[#2D2A2A]/15 pt-4 font-mono text-[11px] tabular-nums tracking-[0.16em] text-[#2D2A2A]/55">
            {LONGITUDE_MARKS.map((mark, idx) => (
              <span key={`${mark}-${idx}`}>{mark}</span>
            ))}
          </div>
        </div>
      </section>

      {/* YoDezeen Monograph / Book Showcase Section */}
      <section
        ref={bookRef}
        className="overflow-x-clip border-t border-[#2D2A2A]/15 bg-[#E0E0E0] py-24 text-[#2D2A2A] lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <motion.div
            style={{ scale: monographTitleScale }}
            className="text-center will-change-transform"
          >
            <h2
              className="font-display font-extrabold uppercase tracking-[-0.04em] text-[#2D2A2A]"
              style={{ fontSize: 'clamp(3rem, 9.5vw, 8.75rem)', lineHeight: 0.88 }}
            >
              MONOGRAPH
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Prose */}
            <div className="lg:col-span-4">
              <p className="font-sans text-sm font-medium uppercase leading-relaxed tracking-[0.04em] text-[#2D2A2A]/90 sm:text-base">
                Ultra-premium developments, bespoke architecture, and evolved design solutions across global capitals. Our ecosystem reflects years of research, craftsmanship, and human-centered spaces.
              </p>

              <button
                type="button"
                onClick={() => onOpenConsultation('Monograph & Private Inquiry')}
                className="mt-7 inline-flex items-center gap-2 bg-[#D1D1CE] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2D2A2A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2D2A2A] hover:text-[#E0E0E0] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D2A2A]"
              >
                <span>Request Private Dossier</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Center Architectural Hardcover Monograph Object with 3D Scroll Rotation */}
            <div
              className="flex justify-center lg:col-span-5"
              style={{ perspective: '1200px' }}
            >
              <motion.div
                style={{
                  rotateZ: bookRotateZ,
                  rotateY: bookRotateY,
                  rotateX: bookRotateX,
                  y: bookY,
                }}
                whileHover={{ rotateZ: 0, rotateY: 0, rotateX: 0, scale: 1.03 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex aspect-[3/4] w-full max-w-[330px] flex-col justify-between border border-[#2D2A2A]/15 bg-[#EAEAE8] p-8 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.28)] will-change-transform"
              >
                {/* Book Spine Edge */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-4 border-r border-[#2D2A2A]/10 bg-gradient-to-r from-black/10 to-transparent"
                />

                <div className="pl-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#2D2A2A]/60">
                    An Ojas Venture
                  </p>
                </div>

                {/* Minimalist Architectural Line Sketch */}
                <div className="my-auto flex flex-col items-center justify-center pl-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 120"
                    className="h-28 w-52 text-[#2D2A2A]"
                    fill="none"
                  >
                    <path
                      d="M15 86 C45 55, 85 45, 118 65 C142 80, 175 40, 205 62"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M32 86 L188 86 M55 72 L165 72 M78 36 L78 96 M112 24 L112 96"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <rect
                      x="92"
                      y="48"
                      width="48"
                      height="38"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                <div className="pl-3 text-center">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.24em] text-[#2D2A2A]">
                    ABHISARGA
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#2D2A2A]/60">
                    Beyond Benchmarks
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Balance Column */}
            <div className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-end lg:text-right">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2D2A2A]/65">
                Edition I · Architecture &amp; Interiors
              </span>
              <span
                className="mt-4 font-display font-extrabold uppercase tracking-[-0.04em] text-[#2D2A2A]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.75rem)', lineHeight: 0.9 }}
              >
                BOOK
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
