import { motion } from 'motion/react';
import { AnimatedSection } from './AnimatedSection';

const projects = [
  {
    id: "01",
    title: "Prathamesh Tours & Travels",
    description: "Built for my father's travel business to make booking trips simpler, faster, and easier. Because planning a vacation shouldn't feel like another full-time job.",
    tags: ["Web Architecture", "Brand Systems", "Live Deployment"],
    roles: ["UI/UX Design", "Frontend Development", "Brand Identity"],
    completed: "2026",
    link: "https://prathamesh-tours-and-travels-44c6j7ine.vercel.app/"
  },
  {
    id: "02",
    title: "Grow Ventures Identity",
    description: "I wanted to prove that finance brands don't have to look boring. This project was all about creating a clean, modern identity that people would actually remember.",
    tags: ["Brand Mechanics", "Print Layout"],
    roles: ["Brand Identity", "Visual Design", "Landing Page Design"],
    completed: "2026",
    link: "/Grow_Ventures.pdf"
  }
];

export function Projects() {
  return (
    <AnimatedSection id="projects" className="px-6 md:px-12 py-16 md:py-28 border-t border-hairline relative bg-transparent">
      
      {/* Editorial Title & Overview */}
      <div className="max-w-7xl mx-auto w-full mb-12 md:mb-20">
        <div className="mb-6 md:mb-8">
          <span className="font-sans text-[15px] md:text-[17px] font-medium tracking-wide text-ink/85 border-b border-hairline/30 pb-3 inline-block">
            Selected Work
          </span>
        </div>
        <div className="grid md:grid-cols-12 gap-6 md:gap-8 items-end">
          <div className="md:col-span-8">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-[4rem] leading-[1.1] tracking-tight font-light text-ink/90">
              Selected <span className="italic text-dim font-light font-serif">Work.</span>
            </h2>
          </div>
          <div className="md:col-span-4 flex justify-start md:justify-end">
             <p className="font-serif text-sm text-ink/70 leading-relaxed font-normal max-w-xs italic text-left md:text-right">
              A showcase of digital craftsmanship. Turning complex requirements into smooth, luxurious user interactions.
            </p>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col max-w-7xl mx-auto w-full">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id} 
            onClick={() => {
              if (typeof navigator !== 'undefined' && navigator.vibrate) {
                navigator.vibrate(8);
              }
              window.open(project.link, '_blank');
            }}
            whileHover={{ y: -2, scale: 1.005 }}
            whileTap={{ scale: 0.99 }}
            className="group block border-t border-hairline py-16 md:py-24 hover:bg-white/[0.01] transition-colors duration-700 cursor-pointer pointer-events-auto"
            variants={{
              hidden: { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)', filter: 'blur(10px)' },
              visible: { 
                opacity: 1, 
                y: 0, 
                clipPath: 'inset(0% 0 0 0)', 
                filter: 'blur(0px)',
                transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
              }
            }}
          >
            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-1 font-sans text-[11px] uppercase tracking-widest text-dim group-hover:text-ink transition-colors duration-500 pt-2 font-medium">
                No. {project.id}
              </div>
              
              <div className="md:col-span-4 flex flex-col gap-6">
                <h3 
                  className="font-serif text-3xl md:text-5xl font-light leading-tight tracking-tight text-ink/90 group-hover:text-ink transition-colors duration-500"
                  style={{ 
                    fontFamily: 'Times New Roman'
                  }}
                >
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-3 font-sans text-[11px] text-dim">
                  {project.tags.map(tag => (
                    <span key={tag} className="border border-hairline/60 rounded-full px-3 py-1 bg-white/5 backdrop-blur-md group-hover:border-ink/20 transition-colors font-light">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Refined Project Metadata */}
              <div className="md:col-span-3 flex flex-col gap-5 pt-2 font-sans text-[13px] text-dim/80 pointer-events-none">
                <div>
                  <span className="text-ink/65 font-medium block mb-1">My Role</span>
                  <ul className="list-none p-0 m-0 space-y-1 text-dim/75 font-light">
                    {project.roles.map(role => (
                      <li key={role} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-sage/65" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-ink/65 font-medium block mb-0.5">Completed</span>
                  <span className="text-dim/75 font-light">{project.completed}</span>
                </div>
              </div>

              <div className="md:col-span-3 flex flex-col justify-start pt-2 items-start">
                <p 
                  className="font-sans text-sm text-ink/70 leading-relaxed font-light mb-6 md:mb-8"
                  style={
                    index === 0 
                      ? {
                          fontFamily: 'Times New Roman',
                          fontWeight: 'normal',
                          fontStyle: 'normal',
                          fontSize: '19px',
                          lineHeight: '22.75px',
                          textAlign: 'left',
                          textDecorationLine: 'none'
                        }
                      : {
                          color: '#fff9f5',
                          fontWeight: 'normal',
                          fontStyle: 'italic',
                          fontFamily: 'Times New Roman',
                          textDecorationLine: 'none',
                          fontSize: '19px',
                          lineHeight: '24.75px'
                        }
                  }
                >
                  {project.description}
                </p>

                {/* Premium Standalone Ghost Button CTA */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (typeof navigator !== 'undefined' && navigator.vibrate) {
                      navigator.vibrate(8);
                    }
                    window.open(project.link, '_blank');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[14px] border border-hairline/60 bg-transparent text-[11px] font-sans tracking-wider text-ink/80 hover:text-ink hover:border-ink/30 hover:bg-white/[0.02] hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.98] hover:shadow-[0_0_15px_rgba(255,255,255,0.03)] transition-all duration-300 ease-out cursor-pointer group/cta"
                >
                  <span>Go Take A Look</span>
                  <span className="transition-transform duration-300 transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5">↗</span>
                </button>
              </div>

              <div className="md:col-span-1 flex justify-end pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <svg className="w-4 h-4 text-sage transform translate-x-[-10px] group-hover:translate-x-0 transition-transform duration-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
        <div className="border-t border-hairline" />
      </div>
    </AnimatedSection>
  );
}
