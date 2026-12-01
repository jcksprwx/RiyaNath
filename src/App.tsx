import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { ProfessionalProfile } from './components/ProfessionalProfile';
import { Qualifications } from './components/Qualifications';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050506] text-charcoal">
        <AmbientBackdrop />
        <PageLoader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-wider focus:text-forest-dark focus:uppercase"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Qualifications />
          <ProfessionalProfile />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
