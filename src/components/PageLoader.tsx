import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { MonogramLogo } from './MonogramLogo';

export function PageLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1700);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          aria-hidden="true"
        >
          {/* Top & Bottom Split Curtains */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute inset-x-0 top-0 h-1/2 border-b border-gold/25 bg-[#050506]"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: '100%',
              transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 border-t border-gold/25 bg-[#050506]"
          />

          {/* Centerpiece Emblem & Typography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 1.06,
              transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-5"
          >
            {/* Rotating Gold Halo around the Advocate Seal */}
            <div className="relative flex items-center justify-center p-4">
              <motion.svg
                viewBox="0 0 120 120"
                className="pointer-events-none absolute h-28 w-28 text-gold/70"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeDasharray="6 6"
                />
              </motion.svg>
              <MonogramLogo variant="light" size="lg" />
            </div>

            {/* Name & Title Staggered Reveal */}
            <div className="flex flex-col items-center text-center">
              <motion.span
                initial={{ opacity: 0, y: 8, letterSpacing: '0.32em' }}
                animate={{ opacity: 1, y: 0, letterSpacing: '0.24em' }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-base font-medium text-soft-white uppercase sm:text-lg"
              >
                {PROFILE.fullName}
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="mt-1.5 text-[11px] font-medium tracking-[0.3em] text-gold uppercase"
              >
                {PROFILE.title}
              </motion.span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
