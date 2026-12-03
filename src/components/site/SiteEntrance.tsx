import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_LANDMARKS } from '../../data/abhisargaSiteData';

interface SiteEntranceProps {
  onComplete?: () => void;
}

const BRAND_LETTERS = Array.from('ABHISARGA');

export function SiteEntrance({ onComplete }: SiteEntranceProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.location.pathname.toLowerCase() === '/design') return false;
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2350);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setVisible(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible]);

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          key="abhisarga-site-entrance"
          initial={{ y: '0%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-label="Abhisarga Studio Entrance"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#0E0E0D] text-white will-change-transform"
        >
          {/* Ambient veiled hero visual */}
          <motion.div
            initial={{ scale: 1.15, opacity: 0.16 }}
            animate={{ scale: 1.02, opacity: 0.34 }}
            transition={{ duration: 2.3, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0"
          >
            <img
              src={HERO_LANDMARKS[0].image}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/50 to-black/85" />
          </motion.div>

          {/* Top Edge Studio Line */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-6 lg:px-12">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75"
            >
              An Ojas Venture
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75"
            >
              Built On Excellence
            </motion.span>
          </div>

          {/* Center Staggered Wordmark Reveal */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/80 sm:text-xs"
            >
              Construction · Development · Architecture · Design
            </motion.p>

            <div
              className="mt-5 flex items-center justify-center overflow-hidden font-display font-extrabold uppercase tracking-[0.16em] text-white"
              style={{ fontSize: 'clamp(2.5rem, 8.2vw, 7rem)', lineHeight: 0.96 }}
            >
              {BRAND_LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ y: '118%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.12 + idx * 0.042,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 0.5 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 h-px w-44 origin-center bg-white sm:w-64"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.78, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-sans text-xs uppercase tracking-[0.24em] text-white/75 sm:text-sm"
            >
              Beyond Benchmarks
            </motion.p>
          </div>

          {/* Progress Line + Skip */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-6 pb-8 lg:px-12">
            <div className="h-px w-32 overflow-hidden bg-white/20 sm:w-48">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.15, ease: 'linear' }}
                className="h-full w-full origin-left bg-white"
              />
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="border border-white/35 bg-black/45 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors duration-150 hover:bg-white hover:text-[#161515] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
