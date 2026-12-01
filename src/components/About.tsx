import { motion } from 'framer-motion';
import { ABOUT_CONTENT, PROFILE } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-ivory/75 py-20 text-charcoal sm:py-24 lg:py-32"
    >
      <div className="bg-editorial-grid-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none">
            <PortraitFrame
              variant="dark"
              imagePath={PROFILE.aboutImagePath}
              imageAlt={PROFILE.aboutImageAlt}
            />
          </div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                {ABOUT_CONTENT.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-3xl leading-tight font-normal text-soft-white sm:text-4xl lg:text-5xl">
              {ABOUT_CONTENT.heading}
            </h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="my-7 h-px w-20 origin-left bg-gold"
              aria-hidden="true"
            />

            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Highlights */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-gold/20 pt-8 sm:grid-cols-3">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item.label} className="border-l-2 border-gold pl-4">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-serif text-lg text-soft-white">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
