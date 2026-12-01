import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Phone } from 'lucide-react';
import { HERO_CONTENT } from '../data/profile';
import { JusticeEmblem } from './JusticeEmblem';
import { PortraitFrame } from './PortraitFrame';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-forest pt-24 pb-16 text-soft-white sm:pt-28 sm:pb-20 lg:pt-24 lg:pb-16"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -14, 0],
                opacity: [0.18, 0.28, 0.18],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gold/15 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, 12, 0],
                opacity: [0.1, 0.18, 0.1],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-gold/10 blur-3xl sm:h-96 sm:w-96"
      />

      {/* Subtle floating geometric frame */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: [0, 2, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-28 right-8 hidden h-32 w-32 border border-gold/10 lg:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex items-center gap-4"
            >
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.24em] text-gold uppercase">
                {HERO_CONTENT.eyebrow}
              </span>
            </motion.div>

            {/* Animated CSS Taraju & Unblindfolded Justice Emblem */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7"
            >
              <JusticeEmblem />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl leading-[1.12] font-normal tracking-tight text-soft-white sm:text-5xl md:text-6xl lg:text-[4rem]"
            >
              Justice begins with{' '}
              <span className="italic text-gold">understanding.</span>
            </motion.h1>

            {/* Animated Gold Divider Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="my-7 h-px w-24 origin-left bg-gold/75"
              aria-hidden="true"
            />

            {/* Supporting Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base leading-relaxed text-soft-white/80 sm:text-lg"
            >
              {HERO_CONTENT.supportingText}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-5"
            >
              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-forest-dark uppercase transition-all duration-300 hover:bg-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-gold/50 px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-soft-white uppercase transition-all duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                <span>{HERO_CONTENT.secondaryCta}</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Portrait Frame */}
          <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-md">
            <PortraitFrame variant="dark" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
