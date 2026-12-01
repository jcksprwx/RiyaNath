import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ADDRESSES, PROFILE } from '../data/profile';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.phoneDisplay;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-forest/75 py-20 text-soft-white sm:py-24 lg:py-32"
    >
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-2xl sm:mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Direct Contact
            </span>
          </div>
          <h2 className="font-serif text-3xl leading-tight font-normal text-soft-white sm:text-4xl lg:text-5xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-4 text-base leading-relaxed text-soft-white/75 sm:text-lg">
            For professional enquiries or correspondence, please reach out via phone or WhatsApp.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Primary Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between border border-gold/30 bg-forest-dark/70 p-7 sm:p-10 lg:col-span-6"
          >
            <div>
              <p className="font-serif text-2xl text-soft-white sm:text-3xl">
                {PROFILE.fullName}
              </p>
              <p className="mt-1 text-xs font-medium tracking-[0.24em] text-gold uppercase">
                {PROFILE.title}
              </p>

              <div className="my-7 h-px w-16 bg-gold/50" aria-hidden="true" />

              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-gold/80 uppercase">
                    Telephone &amp; WhatsApp
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={PROFILE.phoneHref}
                      className="font-serif text-2xl tracking-wide text-soft-white transition-colors hover:text-gold sm:text-3xl"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-gold/35 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-gold uppercase transition-colors hover:border-gold hover:bg-gold/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-gold/80 uppercase">
                    Email
                  </p>
                  <a
                    href={PROFILE.emailHref}
                    className="inline-flex items-center gap-2.5 font-serif text-lg tracking-wide text-soft-white transition-colors hover:text-gold sm:text-xl"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span className="break-all">{PROFILE.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              <a
                href={PROFILE.phoneHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 bg-gold px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-forest-dark uppercase transition-colors duration-300 hover:bg-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>

              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 border border-gold/50 px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-soft-white uppercase transition-colors duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Address Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {ADDRESSES.map((addr, index) => (
              <motion.div
                key={addr.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 * (index + 1),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between border border-gold/20 bg-forest-light/35 p-7 transition-colors duration-300 hover:border-gold/45 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-2.5 text-gold">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
                      {addr.label}
                    </span>
                  </div>
                  <address className="mt-4 space-y-1 not-italic text-base leading-relaxed text-soft-white/85">
                    {addr.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/15">
                  <a
                    href={addr.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2 text-xs font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:text-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
