import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_DATA } from '../data/abhisargaData';

interface EntranceOverlayProps {
  onComplete?: () => void;
  skip?: boolean;
}

const BRAND_LETTERS = Array.from('ABHISARGA');

export function EntranceOverlay({ onComplete, skip = false }: EntranceOverlayProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (skip) return false;
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!visible) {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2400);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setVisible(false);
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible]);

  const handleDismiss = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={() => onCompleteRef.current?.()}>
      {visible && (
        <motion.div
          key="abhisarga-entrance"
          initial={{ y: '0%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-label="Abhisarga Studio Entrance"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#0E0E0D] text-white will-change-transform"
        >
          {/* Atmospheric veiled architectural backdrop (YoDezeen-inspired entry veil) */}
          <motion.div
            initial={{ scale: 1.14, opacity: 0.14 }}
            animate={{ scale: 1.03, opacity: 0.3 }}
            transition={{ duration: 2.3, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0"
          >
            <img
              src={HERO_DATA.image}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85" />
          </motion.div>

          {/* Top Edge Metadata */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-6 lg:px-12">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75"
            >
              An Ojas Venture
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75"
            >
              Gurugram · Global Capitals
            </motion.span>
          </div>

          {/* Center Monumental Staggered ABHISARGA Reveal */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/80 sm:text-xs"
            >
              Architecture and Interior Design Studio
            </motion.p>

            <div
              className="mt-5 flex items-center justify-center overflow-hidden font-display font-extrabold uppercase tracking-[0.16em] text-white"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 6.75rem)', lineHeight: 1 }}
            >
              {BRAND_LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.15 + idx * 0.045,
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
              transition={{ duration: 0.95, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 h-px w-44 origin-center bg-white sm:w-64"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.75, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-sans text-xs uppercase tracking-[0.22em] text-white/75 sm:text-sm"
            >
              Beyond Benchmarks
            </motion.p>
          </div>

          {/* Bottom Progress Hairline & Skip Control */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-6 pb-8 lg:px-12">
            <div className="h-px w-32 overflow-hidden bg-white/20 sm:w-48">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.2, ease: 'linear' }}
                className="h-full w-full origin-left bg-white"
              />
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              className="border border-white/35 bg-black/45 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors duration-150 hover:bg-white hover:text-[#2D2A2A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
