import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

interface PortraitFrameProps {
  variant?: 'dark' | 'light';
  className?: string;
  priority?: boolean;
  imagePath?: string;
  imageAlt?: string;
}

/**
 * Displays the portrait or editorial artwork at `imagePath` (defaults to `assets/riya-nath.jpg`).
 * When the image file is not yet present, gracefully renders an editorial
 * architectural monogram placeholder.
 */
export function PortraitFrame({
  variant = 'dark',
  className = '',
  priority = false,
  imagePath = PROFILE.portraitPath,
  imageAlt = PROFILE.portraitAlt,
}: PortraitFrameProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const isDark = variant === 'dark';
  const surfaceBg = isDark ? 'bg-forest-dark/80' : 'bg-ivory-dark/70';
  const frameBorder = isDark ? 'border-gold/30' : 'border-forest/20';
  const innerBorder = isDark ? 'border-gold/15' : 'border-gold/35';
  const labelText = isDark ? 'text-soft-white/70' : 'text-muted';
  const nameText = isDark ? 'text-soft-white' : 'text-forest';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      {/* Offset architectural gold accent frame */}
      <div
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full border border-gold/40 sm:-right-3.5 sm:-bottom-3.5"
        aria-hidden="true"
      />

      <div
        className={`relative aspect-[3/4] w-full overflow-hidden border ${frameBorder} ${surfaceBg}`}
      >
        {!imageFailed ? (
          <img
            src={imagePath}
            alt={imageAlt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
          />
        ) : (
          <div
            className="relative flex h-full w-full flex-col items-center justify-between p-6 text-center sm:p-8"
            role="img"
            aria-label="Portrait placeholder for Riya Nath, Advocate"
          >
            {/* Subtle corner hairlines */}
            <div
              className={`pointer-events-none absolute inset-3 border ${innerBorder}`}
              aria-hidden="true"
            />

            {/* Top architectural caption */}
            <div className="relative z-10 flex w-full items-center justify-between text-[10px] uppercase tracking-[0.24em] text-gold/80">
              <span>Portrait</span>
              <span>Advocate</span>
            </div>

            {/* Center monogram emblem */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-5 flex h-24 w-24 items-center justify-center border border-gold/45 bg-forest/30 sm:h-28 sm:w-28">
                <div className="flex h-20 w-20 items-center justify-center border border-gold/25 sm:h-24 sm:w-24">
                  <span className="font-serif text-3xl font-medium tracking-[0.18em] text-gold sm:text-4xl">
                    {PROFILE.monogram}
                  </span>
                </div>
              </div>

              <p className={`font-serif text-xl tracking-wide sm:text-2xl ${nameText}`}>
                {PROFILE.fullName}
              </p>
              <div className="my-2.5 h-px w-10 bg-gold/60" aria-hidden="true" />
              <p className={`text-xs uppercase tracking-[0.25em] ${labelText}`}>
                {PROFILE.title}
              </p>
            </div>

            {/* Bottom subtle placeholder note */}
            <div className="relative z-10 flex flex-col items-center gap-1">
              <span className={`text-[11px] tracking-wide ${labelText}`}>
                Photograph Coming Soon
              </span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
