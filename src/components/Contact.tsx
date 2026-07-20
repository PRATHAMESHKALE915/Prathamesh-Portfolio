import { AnimatedSection } from './AnimatedSection';
import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });



  const businessColor = useTransform(
    scrollYProgress,
    [0.7, 1],
    ["var(--color-ink)", "var(--color-sage)"]
  );

  return (
    <AnimatedSection id="contact" className="relative min-h-[75vh] px-6 md:px-12 py-16 md:py-28 border-t border-hairline overflow-hidden">
      
      {/* Soft spotlight behind the text */}
      <div className="absolute top-1/2 left-1/4 w-[60vw] h-[60vw] bg-sage/5 rounded-full blur-[120px] mix-blend-screen opacity-50 transform -translate-y-1/2 pointer-events-none" />

      <div ref={containerRef} className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-start h-full gap-24 relative z-10">
        
        <div className="w-full md:w-3/5">
          <div className="mb-6 md:mb-8">
            <span className="font-sans text-[15px] md:text-[17px] font-medium tracking-wide text-ink/85 border-b border-hairline/30 pb-3 inline-block">Let's Talk</span>
          </div>

          <motion.div 
            className="font-serif text-[3.5rem] md:text-[6.5rem] lg:text-[8rem] leading-[0.95] tracking-tighter"
            initial={{ opacity: 0, y: 50, clipPath: 'inset(100% 0 0 0)', filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            You made it<br /> 
            <span className="italic font-light">this far.</span>
            <br />
            <motion.span 
              className="font-sans font-medium tracking-tight text-[2.5rem] md:text-[5rem] lg:text-[6.5rem] block mt-4 leading-[1.1]"
              style={{ color: businessColor }}
            >
              Might as well say hi.
            </motion.span>
          </motion.div>
        </div>
        
        {/* Floating Information Panel */}
        <motion.div 
          className="w-full md:w-2/5 xl:w-[45%] md:mt-24 flex justify-end"
          initial={{ opacity: 0, x: 50, clipPath: 'inset(0 0 0 100%)', filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, clipPath: 'inset(0 0 0 0%)', filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div 
            className="glass-panel p-10 md:p-14 w-full max-w-md xl:max-w-[480px] transition-all duration-500 hover:shadow-[0_25px_90px_rgba(0,0,0,0.35)] hover:scale-[1.01] hover:border-white/20"
            style={{
              background: 'rgba(255, 255, 255, 0.035)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 24px 80px rgba(0, 0, 0, 0.3)',
              backdropFilter: 'blur(48px) saturate(180%) brightness(1.15)',
              WebkitBackdropFilter: 'blur(48px) saturate(180%) brightness(1.15)',
            }}
          >
            <div className="flex flex-col gap-10 md:gap-12 relative z-10">
              
              <a 
                href="mailto:Prathameshkaleai@gmail.com" 
                onClick={() => { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(8); }}
                className="flex justify-between items-end group cursor-pointer border-b border-hairline/50 pb-6 w-full hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-[12px] md:text-[13px] tracking-wide font-medium text-ink/50 group-hover:text-ink/80 transition-colors duration-300">Email</span>
                  <span className="font-serif text-lg md:text-[23px] lg:text-[26px] leading-[1.25] text-ink/90 group-hover:text-white transition-colors duration-300 no-underline">Prathameshkaleai@gmail.com</span>
                </div>
                <ArrowUpRight size={18} className="text-dim/40 group-hover:text-ink transition-all duration-300 transform group-hover:translate-x-1.5 group-hover:-translate-y-1.5 flex-shrink-0 mb-1" />
              </a>

              <a 
                href="tel:7715909364" 
                onClick={() => { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(8); }}
                className="flex justify-between items-end group cursor-pointer border-b border-hairline/50 pb-6 w-full hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-[12px] md:text-[13px] tracking-wide font-medium text-ink/50 group-hover:text-ink/80 transition-colors duration-300">Phone</span>
                  <span className="font-serif text-lg md:text-[23px] lg:text-[26px] leading-[1.25] text-ink/90 group-hover:text-white transition-colors duration-300 no-underline">+91 77159 09364</span>
                </div>
                <ArrowUpRight size={18} className="text-dim/40 group-hover:text-ink transition-all duration-300 transform group-hover:translate-x-1.5 group-hover:-translate-y-1.5 flex-shrink-0 mb-1" />
              </a>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

export function Footer() {
  return (
    <footer className="w-full py-12 px-6 md:px-12 border-t border-hairline/60 bg-cream text-dim font-mono text-[9px] uppercase tracking-widest relative z-10">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <span>© {new Date().getFullYear()} PK</span>
        <span className="text-dim/80">Built with curiosity, countless revisions, and probably too many open browser tabs.</span>
      </div>
    </footer>
  );
}
