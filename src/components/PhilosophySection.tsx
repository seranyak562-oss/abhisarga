import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { HERO_DATA, PHILOSOPHY_DATA } from '../data/abhisargaData';
import { EditorialImage } from './EditorialImage';

function ScrollRevealWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] last:mr-0">
      {word}
    </motion.span>
  );
}

export function PhilosophySection() {
  const statementRef = useRef<HTMLDivElement | null>(null);
  const splitRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: statementProgressRaw } = useScroll({
    target: statementRef,
    offset: ['start 0.88', 'center 0.45'],
  });

  const { scrollYProgress: splitProgressRaw } = useScroll({
    target: splitRef,
    offset: ['start end', 'end start'],
  });

  const statementProgress = useSpring(statementProgressRaw, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const splitProgress = useSpring(splitProgressRaw, {
    stiffness: 85,
    damping: 22,
    restDelta: 0.001,
  });

  // Abhisarga & YoDezeen scroll-linked image tilt + parallax scale
  const cardRotate = useTransform(splitProgress, [0, 0.45, 1], [-3, 0, 1.8]);
  const cardY = useTransform(splitProgress, [0, 1], [42, -42]);
  const innerScale = useTransform(splitProgress, [0, 0.5, 1], [1.15, 1.05, 1.0]);

  const primaryWords = HERO_DATA.statementPrimary.split(' ');
  const secondaryWords = HERO_DATA.statementSecondary.split(' ');

  return (
    <section
      id="philosophy"
      className="scroll-mt-20 overflow-x-clip bg-[#E0E0E0] py-20 text-[#2D2A2A] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* YoDezeen-style Scroll-Scrubbed Word-by-Word Giant Statement */}
        <div ref={statementRef} className="mx-auto max-w-6xl text-center">
          <h2
            className="font-display font-bold uppercase tracking-[-0.03em] text-[#2D2A2A] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 4.3vw, 4.25rem)', lineHeight: 1.04 }}
          >
            {primaryWords.map((word, idx) => {
              const start = (idx / primaryWords.length) * 0.55;
              const end = start + 0.25;
              return (
                <ScrollRevealWord
                  key={`p-${idx}`}
                  word={word}
                  progress={statementProgress}
                  range={[start, Math.min(end, 1)]}
                />
              );
            })}
          </h2>
          <p
            className="mt-3 font-display font-bold uppercase tracking-[-0.03em] text-[#2D2A2A]/75 text-balance"
            style={{ fontSize: 'clamp(1.5rem, 3.6vw, 3.4rem)', lineHeight: 1.06 }}
          >
            {secondaryWords.map((word, idx) => {
              const start = 0.35 + (idx / secondaryWords.length) * 0.45;
              const end = start + 0.22;
              return (
                <ScrollRevealWord
                  key={`s-${idx}`}
                  word={word}
                  progress={statementProgress}
                  range={[start, Math.min(end, 1)]}
                />
              );
            })}
          </p>
        </div>

        {/* Asymmetric Editorial Philosophy Split with Scroll Tilt & Parallax Image */}
        <div
          ref={splitRef}
          className="mt-20 grid grid-cols-1 items-stretch gap-10 border-t border-[#2D2A2A]/15 pt-14 lg:mt-28 lg:grid-cols-12 lg:gap-16 lg:pt-20"
        >
          <div className="lg:col-span-7">
            <motion.div
              style={{ rotate: cardRotate, y: cardY }}
              className="h-full overflow-hidden bg-[#D2D1CE] will-change-transform"
            >
              <motion.div
                style={{ scale: innerScale }}
                className="h-full w-full will-change-transform"
              >
                <EditorialImage
                  src={PHILOSOPHY_DATA.image}
                  alt={PHILOSOPHY_DATA.alt}
                  fallbackLabel="THE PHILOSOPHY"
                  fallbackSublabel="Abhisarga Designs"
                  className="h-full min-h-[340px] w-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#2D2A2A]/65">
                {PHILOSOPHY_DATA.kicker}
              </p>

              <h3
                className="mt-4 font-display font-bold tracking-[-0.025em] text-[#2D2A2A] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 2.8vw, 2.75rem)', lineHeight: 1.1 }}
              >
                {PHILOSOPHY_DATA.headline}
              </h3>

              <div className="mt-7 space-y-5 font-sans text-[15px] leading-[1.7] text-[#2D2A2A]/85 sm:text-base">
                {PHILOSOPHY_DATA.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-[#2D2A2A]/15 pt-6">
              <a
                href="#expertise"
                className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#2D2A2A] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D2A2A]"
              >
                <span>Discover Our Complete Ecosystem</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
