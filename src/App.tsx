/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Lenis from 'lenis';
import { NavBar } from './components/NavBar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Skills } from './components/Skills';
import { Contact, Footer } from './components/Contact';
import { Background } from './components/Background';
import { Cursor } from './components/Cursor';

import { MotionConfig } from 'motion/react';
import { ParallaxProvider } from './components/SpringParallax';


export default function App() {
  useEffect(() => {
    // Only initialize Lenis on desktop
    const isMobile = window.innerWidth < 768 || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    if (isMobile) return;

    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.6,
      touchMultiplier: 1.2,
    });

    (window as any).lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      (window as any).lenis = undefined;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ParallaxProvider>
        <div className="min-h-screen bg-cream text-ink font-sans selection:bg-ink selection:text-cream">
          <Cursor />
          <Background />

          
          <NavBar />
          
          <div className="relative pt-[72px]">
            {/* Vertical Editorial Line */}
            <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-hairline z-0 hidden md:block mix-blend-screen opacity-20" />

            <main className="relative z-10 md:pl-[1px]">
              <Hero />
              <About />
              <Projects />
              <Certifications />
              <Skills />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      </ParallaxProvider>
    </MotionConfig>
  );
}

