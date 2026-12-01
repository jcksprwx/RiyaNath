import { motion } from 'framer-motion';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { MonogramLogo } from './MonogramLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-gold/20 bg-forest-dark py-12 text-soft-white sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <MonogramLogo variant="light" size="md" />
            <div>
              <p className="font-serif text-lg tracking-wide text-soft-white">
                {PROFILE.fullName} — <span className="text-gold">{PROFILE.title}</span>
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.12em] text-soft-white/75 transition-colors hover:text-gold"
                >
                  <Phone className="h-3 w-3 text-gold" aria-hidden="true" />
                  <span>{PROFILE.phoneDisplay}</span>
                </a>
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.08em] text-soft-white/75 transition-colors hover:text-gold"
                >
                  <Mail className="h-3 w-3 text-gold" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className="text-xs tracking-[0.14em] text-soft-white/70 uppercase transition-colors hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to Top */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Back to top"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 border border-gold/35 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-gold uppercase transition-colors hover:border-gold hover:bg-gold/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.button>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-gold/15 pt-7 text-xs text-soft-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
          <a
            href={PROFILE.emailHref}
            className="tracking-wider text-gold/80 transition-colors hover:text-gold"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
