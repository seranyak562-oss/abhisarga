import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { HERO_DATA } from '../data/abhisargaData';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    restDelta: 0.001,
  });

  const imageY = useTransform(smoothScroll, [0, 1], ['0%', '20%']);
  const imageScale = useTransform(smoothScroll, [0, 1], [1.02, 1.18]);
  const contentY = useTransform(smoothScroll, [0, 1], ['0%', '-20%']);
  const contentOpacity = useTransform(smoothScroll, [0, 0.72], [1, 0.16]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[680px] h-screen max-h-[1080px] w-full flex-col justify-between overflow-hidden bg-[#181716] text-white"
    >
      {/* Scroll-scrubbed Inertial Parallax & Scale Hero Image */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        initial={{ scale: 1.09 }}
        animate={{ scale: 1.02 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <EditorialImage
          src={HERO_DATA.image}
          alt={HERO_DATA.alt}
          fallbackLabel="ABHISARGA DESIGN"
          fallbackSublabel="Sophisticated · Contemporary · Timeless"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Measured contrast scrim for >=4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/80"
      />

      {/* Top spacer for fixed navbar */}
      <div className="h-20" aria-hidden="true" />

      {/* Center Editorial Focal Anchor with gentle counter-parallax */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 text-center will-change-transform lg:px-12"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/85 sm:text-xs"
        >
          {HERO_DATA.kicker}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 font-display font-extrabold uppercase tracking-[-0.04em] text-white text-balance"
          style={{ fontSize: 'clamp(3.5rem, 10vw, 8.75rem)', lineHeight: 0.92 }}
        >
          {HERO_DATA.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl font-sans text-base font-normal leading-relaxed text-white/90 sm:text-lg"
        >
          {HERO_DATA.quote}
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          href="#gallery"
          className="mt-8 inline-flex items-center gap-3 bg-[#E0E0E0] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#2D2A2A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Explore Design Gallery
        </motion.a>
      </motion.div>

      {/* Bottom YoDezeen-style edge strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between gap-4 px-6 pb-8 lg:px-12">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
            Abhisarga Designs
          </span>
          <span className="hidden text-white/40 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
            {HERO_DATA.locationCaption}
          </span>
        </div>

        <a
          href="#philosophy"
          aria-label="Scroll to Philosophy section"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/85 whitespace-nowrap shrink-0 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
