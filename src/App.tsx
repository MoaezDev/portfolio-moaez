import { Suspense } from 'react';
import Header from '@components/layout/Header';
import Footer from '@components/layout/Footer';
import Hero from '@components/sections/Hero';
import About from '@components/sections/About';
import Experience from '@components/sections/Experience';
import Projects from '@components/sections/Projects';
import Skills from '@components/sections/Skills';
import Contact from '@components/sections/Contact';
import TechMarquee from '@components/sections/TechMarquee';
import ScrollProgress from '@components/ui/ScrollProgress';
import SectionIndicator from '@components/ui/SectionIndicator';
import AnimatedBackground from '@components/ui/AnimatedBackground';
import WelcomeSplash from '@components/ui/WelcomeSplash';
import CustomCursor from '@components/ui/CustomCursor';
import FloatingCTA from '@components/ui/FloatingCTA';

const App = () => (
  <div className="relative min-h-screen overflow-x-hidden bg-night-950 text-night-100">
    <WelcomeSplash duration={2600} />
    <CustomCursor />
    <AnimatedBackground />
    <ScrollProgress />
    <SectionIndicator />
    <Header />
    <Suspense fallback={<div className="p-10 text-night-300">Loading…</div>}>
      <main>
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <Hero />
        </div>
        <TechMarquee />
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </div>
      </main>
    </Suspense>
    <Footer />
    <FloatingCTA />
  </div>
);

export default App;
