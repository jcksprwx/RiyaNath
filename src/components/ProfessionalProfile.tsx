import { motion } from 'framer-motion';
import { PROFESSIONAL_PROFILE_CONTENT } from '../data/profile';

export function ProfessionalProfile() {
  return (
    <section
      id="professional-profile"
      className="relative overflow-hidden bg-ivory/75 py-20 text-charcoal sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:self-start"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
                {PROFESSIONAL_PROFILE_CONTENT.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-3xl leading-tight font-normal text-soft-white sm:text-4xl lg:text-5xl">
              {PROFESSIONAL_PROFILE_CONTENT.heading}
            </h2>

            <div className="my-7 h-px w-20 bg-gold" aria-hidden="true" />

            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {PROFESSIONAL_PROFILE_CONTENT.description}
            </p>

            <p className="mt-6 border-l-2 border-gold/60 pl-4 text-xs leading-relaxed tracking-wide text-muted/90">
              {PROFESSIONAL_PROFILE_CONTENT.note}
            </p>
          </motion.div>

          {/* Right Editorial List Column */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-gold/15 border-y border-gold/15">
              {PROFESSIONAL_PROFILE_CONTENT.categories.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group py-6 transition-colors duration-300 sm:py-7"
                >
                  <div className="flex items-start gap-5 sm:gap-7">
                    <span className="mt-1 font-serif text-lg text-gold transition-colors duration-300 group-hover:text-gold-light sm:text-xl">
                      {item.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-xl font-medium text-soft-white transition-colors duration-300 group-hover:text-gold sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
