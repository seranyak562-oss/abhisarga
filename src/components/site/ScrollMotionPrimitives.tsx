import { useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  zoomRange?: [number, number];
  yRange?: [number, number];
  overlay?: ReactNode;
  fallbackTitle?: string;
  preserveAspect?: boolean;
}

export function ParallaxFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/10]',
  zoomRange = [1.04, 1.0],
  yRange = [-14, 14],
  overlay,
  fallbackTitle,
  preserveAspect = false,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const scale = useTransform(scrollYProgress, [0, 0.65, 1], [zoomRange[0], zoomRange[1], zoomRange[1]]);

  if (preserveAspect) {
    return (
      <div ref={containerRef} className={`relative py-2 ${className}`}>
        {!failed ? (
          <motion.div style={{ y }} className="relative will-change-transform">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.975 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              className="will-change-transform"
            >
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className="block h-auto w-full object-contain"
              />
              {overlay}
            </motion.div>
          </motion.div>
        ) : (
          <div className="flex min-h-[280px] w-full flex-col items-center justify-center bg-[#232120] p-8 text-center text-[#E0E0E0]">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E0E0E0]/60">
              ABHISARGA ARCHIVE
            </span>
            <p className="mt-2 font-display text-xl font-bold uppercase tracking-tight">
              {fallbackTitle ?? alt}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#1B1A19] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <motion.div
          style={{ y, scale }}
          className="absolute -inset-3 will-change-transform"
        >
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        </motion.div>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#232120] p-8 text-center text-[#E0E0E0]">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E0E0E0]/60">
            ABHISARGA ARCHIVE
          </span>
          <p className="mt-2 font-display text-xl font-bold uppercase tracking-tight">
            {fallbackTitle ?? alt}
          </p>
        </div>
      )}
      {overlay}
    </div>
  );
}

function ScrubWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = Math.max(0, (index / total) * 0.58);
  const end = Math.min(1, start + 0.28);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const y = useTransform(progress, [start, end], [8, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block will-change-transform mr-[0.28em]"
    >
      {word}
    </motion.span>
  );
}

interface WordScrubStatementProps {
  text: string;
  className?: string;
}

export function WordScrubStatement({ text, className = '' }: WordScrubStatementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'end 0.45'],
  });

  const words = text.split(/\s+/);

  return (
    <div ref={ref} className={className}>
      {words.map((word, idx) => (
        <ScrubWord
          key={`${word}-${idx}`}
          word={word}
          index={idx}
          total={words.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}

interface KineticTickerProps {
  phrase: string;
}

export function KineticTicker({ phrase }: KineticTickerProps) {
  return (
    <div
      aria-label={phrase}
      className="overflow-hidden border-y border-[#2D2A2A]/15 bg-[#141414] py-6 text-[#E0E0E0] select-none"
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="flex items-center">
            <span className="px-6 font-display text-2xl font-extrabold uppercase tracking-[0.06em] sm:text-4xl">
              {phrase}
            </span>
            <span className="font-mono text-xs text-white/40" aria-hidden="true">
              /
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
