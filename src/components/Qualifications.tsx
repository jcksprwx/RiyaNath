import { motion } from 'framer-motion';
import { QUALIFICATIONS } from '../data/profile';

export function Qualifications() {
  return (
    <section
      id="qualifications"
      className="relative overflow-hidden border-y border-forest/10 bg-ivory-dark/45 py-20 text-charcoal sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-2xl sm:mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Educational Background
            </span>
          </div>
          <h2 className="font-serif text-3xl leading-tight font-normal text-forest sm:text-4xl lg:text-5xl">
            Academic Excellence
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            A multidisciplinary academic foundation uniting commerce, law, and education.
          </p>
        </motion.div>

        {/* Two-column desktop, single-column mobile grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {QUALIFICATIONS.map((qual, index) => (
            <motion.article
              key={qual.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col justify-between border border-forest/15 bg-ivory p-7 transition-colors duration-300 hover:border-gold sm:p-9"
            >
              {/* Animated gold top accent on hover */}
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block text-[11px] font-semibold tracking-[0.22em] text-gold-dark uppercase">
                    {qual.discipline}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-medium tracking-tight text-forest sm:text-4xl">
                    {qual.degree}
                  </h3>
                </div>
                <span className="font-serif text-2xl font-normal text-gold/85 transition-colors duration-300 group-hover:text-gold sm:text-3xl">
                  {qual.number}
                </span>
              </div>

              <div className="mt-8 border-t border-forest/10 pt-5">
                <p className="text-base font-medium text-charcoal sm:text-lg">
                  {qual.fullTitle}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
