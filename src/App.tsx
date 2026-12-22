import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { useGSAP } from '@gsap/react';
import { gsap, MOTION, prefersReducedMotion, ScrollTrigger } from './lib/motion';
import { ChalkFilters } from './components/ChalkFilters';
import { ChalkDustCanvas } from './components/ChalkDustCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ValueEquationLab } from './components/ValueEquationLab';
import { ProofStrip } from './components/ProofStrip';
import { SystemSection } from './components/SystemSection';
import { StartFreeSection } from './components/StartFreeSection';
import { RoadmapBuilder } from './components/RoadmapBuilder';
import { AcquisitionSection } from './components/AcquisitionSection';
import { SkoolSection } from './components/SkoolSection';
import { WorkshopSection } from './components/WorkshopSection';
import { WallOfProof } from './components/WallOfProof';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const appRef = useRef<HTMLDivElement | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: MOTION.lenisDuration,
      easing: MOTION.lenisEasing,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Chalk "eraser" wipe on key alternating section transitions
  useGSAP(
    () => {
      const root = appRef.current;
      if (!root || prefersReducedMotion()) return;

      const wipes = root.querySelectorAll<HTMLElement>('.eraser-wipe');
      wipes.forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: MOTION.durationEraser,
            ease: MOTION.easeEraser,
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
      };
    },
    { scope: appRef }
  );

  const scrollToTarget = useCallback((href: string) => {
    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, []);

  return (
    <div ref={appRef} className="relative min-h-screen bg-[#0E110F] text-[#F1EFE8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[250] focus:rounded-full focus:bg-[#34D058] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#0E110F]"
      >
        Skip to content
      </a>

      <ChalkFilters />
      <ChalkDustCanvas />
      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar onJumpTo={scrollToTarget} />

      <main id="main-content" className="relative z-20">
        <HeroSection
          ready={heroReady}
          onScrollToBooks={() => scrollToTarget('#system')}
        />
        <ValueEquationLab />
        <div className="eraser-wipe">
          <ProofStrip />
        </div>
        <SystemSection />
        <div className="eraser-wipe">
          <StartFreeSection />
        </div>
        <RoadmapBuilder />
        <div className="eraser-wipe">
          <AcquisitionSection />
        </div>
        <SkoolSection />
        <WorkshopSection />
        <WallOfProof />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
