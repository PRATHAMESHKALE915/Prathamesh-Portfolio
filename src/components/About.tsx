import { motion } from 'motion/react';
import { AnimatedSection } from './AnimatedSection';
import { ParallaxElement } from './SpringParallax';

export function About() {
  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 40, 
      filter: 'blur(8px)', 
      clipPath: 'inset(100% 0 0 0)' 
    },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      clipPath: 'inset(0% 0 0 0)',
      transition: {
        delay: custom * 0.15,
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  return (
    <AnimatedSection id="about" className="px-6 md:px-12 py-16 md:py-28 border-t border-hairline relative">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-12 md:gap-8">
        
        <div className="md:col-span-12 mb-6 md:mb-8">
          <ParallaxElement depth="background" scrollFactor={-2}>
            <motion.span 
              className="font-sans text-[15px] md:text-[17px] font-medium tracking-wide text-ink/85 border-b border-hairline/30 pb-3 inline-block"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              viewport={{ once: true, margin: "-40px" }}
              custom={0}
            >
              About
            </motion.span>
          </ParallaxElement>
        </div>
        
        <div className="md:col-span-5 flex flex-col justify-start">
          <ParallaxElement depth="midground" scrollFactor={5} className="flex flex-col gap-8">
            <motion.h2 
              className="font-serif text-3xl md:text-5xl lg:text-[4rem] leading-[1.1] tracking-tight font-light text-ink/90"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={1}
            >
              Never stick <br/>
              <span className="italic text-dim">to just one lane.</span>
            </motion.h2>
            
            <motion.div 
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={3}
              className="p-6 border-l border-hairline/40 bg-white/[0.01] backdrop-blur-sm rounded-r-lg mt-8"
            >
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-dim block mb-2">Philosophy</span>
              <p 
                className="font-serif italic text-ink/80 leading-relaxed"
                style={{ fontSize: '16px' }}
              >
                Everything I learn becomes part of my creative practice and system.
              </p>
            </motion.div>
          </ParallaxElement>
        </div>

        <div className="md:col-start-7 md:col-span-5 flex flex-col justify-center font-sans text-sm md:text-base text-ink/70 leading-relaxed font-light mt-12 md:mt-0">
          <ParallaxElement depth="foreground" scrollFactor={-4} className="flex flex-col gap-12">
            <motion.p 
              className="first-letter:text-5xl first-letter:font-serif first-letter:text-ink first-letter:mr-3 first-letter:float-left first-letter:leading-[0.8]"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={2}
              style={{ fontWeight: 'bold' }}
            >
              Hey, I'm Prathamesh Kale. I'm currently in my second year of BFM and I'm the kind of person who can't leave an idea alone until I've built it.
            </motion.p>
            
            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={3}
              style={{ fontWeight: 'bold' }}
            >
              Most people know me as the guy who's always experimenting with something new. One week it's AI, the next it's branding, designing websites, editing videos, or creating graphics just because I wanted to see if I could.
            </motion.p>
            
            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={4}
              style={{ fontWeight: 'bold' }}
            >
              I've worked on projects like Grow Ventures and my father's travel business, turning ideas into something real while learning a lot through trial, error, and way too many late nights.
            </motion.p>

            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={5}
              style={{ fontWeight: 'bold' }}
            >
              When I'm not building something, I'm probably exploring a new AI tool or obsessing over tiny design details that most people will never notice. Long term, I'd love to direct a film because storytelling and cinematography have fascinated me for as long as I can remember.
            </motion.p>
          </ParallaxElement>
        </div>

      </div>
    </AnimatedSection>
  );
}
