import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { AnimatedSection } from './AnimatedSection';
import { Camera, Laptop, Palette, Headphones, LineChart, Coffee, BookOpen, Sparkles } from 'lucide-react';

// ----------------------------------------------------
// TypeScript Interfaces
// ----------------------------------------------------
interface Artifact {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  story: string;
  spec: string;
}

const ARTIFACTS: Record<string, Artifact> = {
  camera: {
    id: "01",
    title: "Cinematography",
    subtitle: "Visual Storytelling",
    desc: "My interest in cinematography and visual storytelling.",
    story: "Obsessed with lighting, framing, narrative depth, and the dream of directing films someday. I view cinematic composition as the ultimate design medium.",
    spec: "50mm Prime / Framing / Storytelling"
  },
  laptop: {
    id: "02",
    title: "AI Products",
    subtitle: "Automation & Experimentation",
    desc: "AI products, automation and experimentation.",
    story: "Building AI-powered applications, experimenting with intelligent workflows, and turning complex ideas into functioning products.",
    spec: "React / Gemini API / Intelligent Workflows"
  },
  sketchbook: {
    id: "03",
    title: "Brand Design",
    subtitle: "Identity & Typography",
    desc: "Branding, typography and interface design.",
    story: "Designing visual identities, presentations, posters, and clean digital experiences with an elegant, grid-based editorial approach.",
    spec: "Layout Design / Typography / Identity"
  },
  headphones: {
    id: "04",
    title: "AI Music",
    subtitle: "Sound Exploration",
    desc: "AI music and sound exploration.",
    story: "Exploring AI-generated music, synthesized sound design, and creative auditory storytelling.",
    spec: "Synthesizers / Auditory Space"
  },
  finance: {
    id: "05",
    title: "Financial Markets",
    subtitle: "Markets & Business",
    desc: "Curiosity about markets, finance and business.",
    story: "Studying financial markets, global business trends, and macroeconomic forces that shape technology and the future.",
    spec: "Capital Markets / Economics / BFM"
  },
  coffee: {
    id: "06",
    title: "Coffee Mug",
    subtitle: "Late-Night Sessions",
    desc: "Late-night building sessions.",
    story: "Midnight experiments and quiet hours of pure craft. This is where ideas turn into physical blueprints and code.",
    spec: "Midnight Brew"
  },
  notebook: {
    id: "07",
    title: "Ideas Notebook",
    subtitle: "Raw Thoughts",
    desc: "Random ideas and sketches.",
    story: "Scribbling random thoughts, conceptual sketches, and structural blueprints before they touch a single pixel or line of code.",
    spec: "Concept Sketches / Blueprints"
  }
};

const getIconComponent = (key: string) => {
  switch (key) {
    case 'camera': return Camera;
    case 'laptop': return Laptop;
    case 'sketchbook': return Palette;
    case 'headphones': return Headphones;
    case 'finance': return LineChart;
    case 'coffee': return Coffee;
    case 'notebook': return BookOpen;
    default: return Sparkles;
  }
};

export function Skills() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [shutterFlash, setShutterFlash] = useState(false);

  const triggerShutter = () => {
    setShutterFlash(true);
    setTimeout(() => setShutterFlash(false), 200);
  };
  
  // Mouse tracking for parallax shift of shadows and paper elements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Highly damped springs for ultra-smooth movement
  const springX = useSpring(mouseX, { stiffness: 45, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 45, damping: 25 });


  const shadowX = useTransform(springX, [-1, 1], [8, -8]);
  const shadowY = useTransform(springY, [-1, 1], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setActiveId(null);
  };

  // Pre-fetch/find current active artifact or fallback to default message
  const activeArtifact = activeId ? ARTIFACTS[activeId] : null;

  return (
    <AnimatedSection id="skills" className="relative min-h-screen border-t border-hairline overflow-hidden bg-transparent py-16 md:py-28 px-6 md:px-12">
      {/* Dynamic Keyframes */}
      <style>{`
        @keyframes imperceptible-flicker {
          0%, 100% { opacity: 0.09; }
          45% { opacity: 0.08; }
          50% { opacity: 0.092; }
          55% { opacity: 0.083; }
          80% { opacity: 0.095; }
          85% { opacity: 0.087; }
        }
      `}</style>
      
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,var(--color-sage)_0%,transparent_75%)] opacity-[0.02]" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header (Editorial Split Layout) */}
        <div className="mb-10 md:mb-16">
          <div className="mb-6 md:mb-8">
            <span className="font-sans text-[15px] md:text-[17px] font-medium tracking-wide text-ink/85 border-b border-hairline/30 pb-3 inline-block">
              Creative Desk
            </span>
          </div>
          <div className="grid md:grid-cols-12 gap-6 md:gap-8 items-end">
            <div className="md:col-span-8">
              <h2 className="font-serif text-3xl md:text-5xl lg:text-[4rem] leading-[1.1] tracking-tight font-light text-ink/90">
                Built From <span className="italic text-dim font-light font-serif">Curiosity.</span>
              </h2>
            </div>
            <div className="md:col-span-4 pt-2">
              <p className="font-serif text-sm text-ink/70 leading-relaxed font-normal italic">
                <span className="hidden md:inline">This desk is basically where random ideas become real projects. Every tool here has earned its place, some helped me learn new skills, while others simply made the journey a little more fun.</span>
                <span className="md:hidden">Scroll through my creative practices and technical skills below.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Desktop View (Responsive Grid Layout) */}
        <div className="hidden md:grid md:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT: The Chronicle Story (Editorial Pane) */}
          <div className="md:col-span-5 flex flex-col justify-between min-h-[400px] border border-hairline/40 bg-white/[0.01] backdrop-blur-sm p-8 md:p-10 rounded-lg relative overflow-hidden">
            {/* Soft decorative top-border glow */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-sage/30 to-transparent" />
            
            <div className="relative z-10 flex-1 flex flex-col justify-between gap-12">
              <div className="space-y-6">
                <span className="font-sans text-[12px] tracking-wide text-sage/80 block border-b border-hairline/20 pb-3 font-medium">
                  {activeArtifact ? activeArtifact.title : "Creative Desk"}
                </span>

                <AnimatePresence mode="wait">
                  {activeArtifact ? (
                    <motion.div
                      key={activeArtifact.id}
                      initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <h3 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-ink">
                        {activeArtifact.title}
                      </h3>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-sage font-medium italic">
                        "{activeArtifact.subtitle}"
                      </p>
                      <p className="font-sans text-sm md:text-base leading-relaxed text-ink/80 font-light tracking-wide">
                        {activeArtifact.story}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.8 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6 pt-12"
                    >
                      <div 
                        className="w-12 h-12 rounded-full border border-hairline/40 flex items-center justify-center animate-pulse"
                        style={{ fontSize: '23px' }}
                      >
                        <span 
                          className="font-mono text-[8px] text-sage"
                          style={{ fontSize: '13px', fontWeight: 'bold', color: '#ffffff' }}
                        >
                          2 AM
                        </span>
                      </div>
                      <p 
                        className="font-serif text-2xl italic font-light text-dim leading-relaxed"
                        style={{ fontWeight: 'bold', color: '#fff7ed' }}
                      >
                        "The desk is quiet, but the mind is running."
                      </p>
                      <p 
                        className="font-sans text-xs md:text-sm text-dim/60 leading-relaxed font-light"
                        style={{ fontStyle: 'italic', fontWeight: 'bold', fontFamily: 'Times New Roman', color: '#e0dbdb', fontSize: '17px' }}
                      >
                        Move your cursor over the camera, sketchbook, laptop, headphones, coffee mug, notebook, or financial reports on the interactive desk to explore my design and research practices.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>


            </div>
          </div>

          {/* RIGHT: The Interactive Cinematic Desk */}
          <div className="md:col-span-7 flex items-center justify-center">
            {/* The Physical Desk Surface container */}
            <div 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full aspect-[4/3] max-w-2xl rounded-2xl border border-hairline/60 bg-gradient-to-b from-[#16120f] to-[#0c0a08] overflow-hidden shadow-2xl pointer-events-auto cursor-crosshair group/desk"
              style={{
                boxShadow: "inset 0 0 80px rgba(0,0,0,0.8), 0 25px 50px -12px rgba(0,0,0,0.5)"
              }}
            >
              {/* Shutter flash overlay */}
              <AnimatePresence>
                {shutterFlash && (
                  <motion.div
                    initial={{ opacity: 0.95 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute inset-0 bg-white/90 z-50 pointer-events-none mix-blend-overlay"
                  />
                )}
              </AnimatePresence>

              {/* Walnut Wood Grain Subtle horizontal overlays */}
              <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_2px,#fff_2px,#fff_4px)] pointer-events-none" />
              
              {/* Deep Cinematic Desk shadows */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-black/80 pointer-events-none" />

              {/* ----------------------------------------------------
                  WARM DESK LAMP & LIGHT CONE (Top Left)
                  ---------------------------------------------------- */}
              {/* Minimalist physical lamp shade silhouette */}
              <div className="absolute top-0 left-0 w-24 h-24 z-30 pointer-events-none">
                <svg className="w-full h-full text-[#2a221d]" viewBox="0 0 100 100">
                  <path d="M 0,0 L 40,0 L 35,25 L 15,35 L 0,25 Z" fill="currentColor" />
                  <circle cx="15" cy="35" r="4" fill="#15100c" />
                  {/* Subtle lamp light bulb glowing element */}
                  <circle cx="15" cy="35" r="2" fill="#fde047" className="animate-pulse" />
                </svg>
              </div>

              {/* Glowing Warm Cone of Light on the desk (Imperceptible Flicker keyframe animation in CSS) */}
              <div 
                className="absolute top-0 left-0 w-[140%] h-[140%] -translate-x-[30%] -translate-y-[30%] rounded-full pointer-events-none z-10"
                style={{
                  background: "radial-gradient(circle at 25% 25%, rgba(253, 224, 71, 0.09) 0%, rgba(251, 146, 60, 0.04) 40%, transparent 70%)",
                  animation: "imperceptible-flicker 8s infinite ease-in-out"
                }}
              />

               {/* ----------------------------------------------------
                  MUG OF COFFEE WITH STEAM (Top Left / Middle Left)
                  ---------------------------------------------------- */}
              <motion.div 
                className="absolute top-[20%] left-[12%] w-16 h-16 z-20 cursor-pointer"
                onPointerOver={() => setActiveId("coffee")}
                animate={{ 
                  scale: activeId === "coffee" ? 1.05 : 1,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Coffee Shadow */}
                <motion.div 
                  className="absolute inset-1 bg-black/50 rounded-full blur-md z-0 pointer-events-none" 
                  style={{ x: shadowX, y: shadowY }}
                />
                
                {/* SVG mug from high angle */}
                <svg className="w-full h-full drop-shadow-xl relative z-10" viewBox="0 0 64 64">
                  {/* Ceramic Handle (smooth curved loop with dual shades for depth) */}
                  <path d="M 44,22 C 54,20 56,38 44,42" stroke="#e3d5ca" strokeWidth="6.5" strokeLinecap="round" fill="none" />
                  <path d="M 44,22 C 54,20 56,38 44,42" stroke="#d5bdaf" strokeWidth="3" strokeLinecap="round" fill="none" />
                  
                  {/* Mug Body (3D Cylinder - Matte Cream Ceramic) */}
                  {/* Bottom curve of the cylinder */}
                  <path d="M 16,30 L 16,46 C 16,54 44,54 44,46 L 44,30 Z" fill="#e3d5ca" />
                  {/* Mug base highlight */}
                  <path d="M 16,46 C 16,54 44,54 44,46" fill="none" stroke="#d5bdaf" strokeWidth="1.5" />
                  
                  {/* Top Ceramic Rim (tilted ellipse representing the mug opening) */}
                  <ellipse cx="30" cy="28" rx="14" ry="9" fill="#f5ebe0" stroke="#e3d5ca" strokeWidth="1.5" />
                  
                  {/* Inner shadow/wall of the mug */}
                  <ellipse cx="30" cy="28" rx="12" ry="7.5" fill="#d5bdaf" />
                  
                  {/* Liquid Coffee surface (slightly deeper inside the mug) */}
                  <ellipse cx="30" cy="29" rx="11" ry="6.8" fill="#3d2314" />
                  
                  {/* Coffee crema / subtle swirl (latte art touch or crema gradient) */}
                  <ellipse cx="32" cy="29.5" rx="8" ry="4.5" fill="#2d170b" />
                  {/* Specular sheen reflection on the liquid */}
                  <path d="M 22,27.5 C 24,25.5 30,25.5 34,26.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                  {/* Specular spot on the rim */}
                  <path d="M 18,26 C 17,27 18,29 20,28" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeLinecap="round" fill="none" />
                </svg>

                {/* SLOW RISING STEAM (SVG Framer Motion looping lines) */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-12 h-16 pointer-events-none flex justify-center gap-1.5 overflow-hidden">
                  {[...Array(3)].map((_, idx) => (
                    <motion.svg
                      key={idx}
                      className="w-2.5 h-full text-white/10"
                      viewBox="0 0 10 40"
                      initial={{ y: 25, opacity: 0 }}
                      animate={{
                        y: [-15, -45],
                        opacity: [0, 0.25, 0.1, 0],
                        scaleX: [1, 1.4, 0.8]
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3 + idx * 0.6,
                        delay: idx * 0.8,
                        ease: "easeInOut"
                      }}
                    >
                      <path d="M5,40 Q2,30 8,20 T2,0" fill="none" stroke="currentColor" strokeWidth="0.75" />
                    </motion.svg>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                className="absolute top-[35%] left-[8%] w-24 h-20 z-20 cursor-pointer"
                onPointerOver={() => setActiveId("camera")}
                onClick={triggerShutter}
                whileTap={{ scale: 0.94, rotate: -2 }}
                animate={{ 
                  scale: activeId === "camera" ? 1.05 : 1,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Dynamic Camera shadow */}
                <motion.div 
                  className="absolute inset-2 bg-black/60 rounded-lg blur-md z-0 pointer-events-none" 
                  style={{ x: shadowX, y: shadowY }}
                />
                
                {/* Handcrafted Camera SVG */}
                <svg className="w-full h-full text-zinc-800 drop-shadow-xl relative z-10" viewBox="0 0 120 100">
                  {/* Camera Main Body */}
                  <rect x="15" y="30" width="90" height="55" rx="6" fill="#18181b" stroke="#27272a" strokeWidth="1" />
                  {/* Textured leatherette mid section */}
                  <rect x="15" y="42" width="90" height="34" fill="#09090b" />
                  {/* Camera Top Plate (metallic) */}
                  <path d="M 15,30 L 15,22 Q 15,20 17,20 L 103,20 Q 105,20 105,22 L 105,30 Z" fill="#2d2d30" stroke="#3f3f46" strokeWidth="0.5" />
                  
                  {/* Shutter Button & Dial with physical action animation */}
                  <motion.rect 
                    x="25" 
                    y="15" 
                    width="10" 
                    height="5" 
                    fill="#52525b"
                    animate={{
                      y: shutterFlash ? 18 : 15,
                    }}
                    transition={{ duration: 0.1 }}
                  />
                  <circle cx="85" cy="16" r="6" fill="#3f3f46" />
                  
                  {/* Red Leica badge indicator with pulsing glow on hover */}
                  <motion.circle 
                    cx="32" 
                    cy="36" 
                    r="3" 
                    fill="#ef4444"
                    animate={{
                      scale: activeId === "camera" ? [1, 1.2, 1] : 1,
                      filter: activeId === "camera" ? "drop-shadow(0 0 3px rgba(239,68,68,0.8))" : "none"
                    }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  />
                  
                  {/* Big Circular Lens (Cinematography central portal) */}
                  <circle cx="60" cy="58" r="24" fill="#18181b" stroke="#52525b" strokeWidth="2" />
                  <circle cx="60" cy="58" r="20" fill="#09090b" />
                  
                  {/* Rotating aperture / iris blades when camera is active */}
                  <g transform="translate(60, 58)">
                    <motion.circle 
                      cx="0" 
                      cy="0" 
                      r="16" 
                      fill="#1e1b4b" 
                      stroke="#312e81" 
                      strokeWidth="1" 
                      animate={{
                        rotate: activeId === "camera" ? 360 : 0,
                        scale: activeId === "camera" ? [1, 0.92, 1.05, 1] : 1
                      }}
                      transition={{
                        rotate: { repeat: Infinity, duration: 20, ease: "linear" },
                        scale: { duration: 0.4 }
                      }}
                    />
                    
                    {/* Aperture blades details */}
                    <g opacity="0.3">
                      {[...Array(6)].map((_, idx) => (
                        <line
                          key={idx}
                          x1="0"
                          y1="0"
                          x2="15"
                          y2="-5"
                          stroke="#4338ca"
                          strokeWidth="0.75"
                          transform={`rotate(${idx * 60})`}
                        />
                      ))}
                    </g>

                    {/* Lens Glass reflections */}
                    <motion.ellipse 
                      cx="-5" 
                      cy="-5" 
                      rx="8" 
                      ry="4" 
                      fill="rgba(255,255,255,0.15)" 
                      transform="rotate(-30)" 
                      animate={{
                        x: activeId === "camera" ? [-1.5, 1.5, -1.5] : 0,
                        y: activeId === "camera" ? [-0.8, 0.8, -0.8] : 0,
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3,
                        ease: "easeInOut"
                      }}
                    />
                    <circle cx="6" cy="6" r="3" fill="rgba(147,197,253,0.18)" />

                    {/* Viewfinder/Rangefinder focus reticle HUD overlay */}
                    <AnimatePresence>
                      {activeId === "camera" && (
                        <motion.g
                          initial={{ opacity: 0, scale: 1.4 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                          {/* 4 Bracket Corners */}
                          <path d="M -15, -15 L -10, -15 M -15, -15 L -15, -10" stroke="var(--color-sage)" strokeWidth="0.75" fill="none" opacity="0.8" />
                          <path d="M 15, -15 L 10, -15 M 15, -15 L 15, -10" stroke="var(--color-sage)" strokeWidth="0.75" fill="none" opacity="0.8" />
                          <path d="M -15, 15 L -10, 15 M -15, 15 L -15, 10" stroke="var(--color-sage)" strokeWidth="0.75" fill="none" opacity="0.8" />
                          <path d="M 15, 15 L 10, 15 M 15, 15 L 15, 10" stroke="var(--color-sage)" strokeWidth="0.75" fill="none" opacity="0.8" />
                          
                          {/* Center focus spot crosshair */}
                          <line x1="-2" y1="0" x2="2" y2="0" stroke="var(--color-sage)" strokeWidth="0.5" />
                          <line x1="0" y1="-2" x2="0" y2="2" stroke="var(--color-sage)" strokeWidth="0.5" />
                        </motion.g>
                      )}
                    </AnimatePresence>
                  </g>
                  
                  {/* Small viewfinder window */}
                  <rect x="75" y="24" width="10" height="6" rx="1" fill="#172554" stroke="#3b82f6" strokeWidth="0.5" />
                </svg>
              </motion.div>

              {/* ----------------------------------------------------
                  02: MACBOOK LAPTOP (AI Products - Center / Middle)
                  ---------------------------------------------------- */}
              <motion.div 
                className="absolute top-[22%] left-[34%] w-60 h-44 z-20 cursor-pointer"
                onPointerOver={() => setActiveId("laptop")}
                animate={{ 
                  scale: activeId === "laptop" ? 1.03 : 1,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Dynamic Laptop shadow */}
                <motion.div 
                  className="absolute inset-x-8 bottom-2 top-10 bg-black/70 rounded-full blur-lg z-0 pointer-events-none" 
                  style={{ x: shadowX, y: shadowY }}
                />

                {/* Handcrafted MacBook SVG */}
                <svg className="w-full h-full text-zinc-700 relative z-10" viewBox="0 0 240 180">
                  {/* MacBook open screen back hinge */}
                  <rect x="25" y="14" width="190" height="120" rx="8" fill="#1c1917" stroke="#2e2a24" strokeWidth="1.5" />
                  {/* Inner screen frame / black bezel */}
                  <rect x="29" y="18" width="182" height="112" rx="4" fill="#0c0a09" />
                  
                  {/* --------------------------------------------------
                      ACTIVE SCREEN CONTENT (The AI Workspace)
                      -------------------------------------------------- */}
                  <foreignObject x="33" y="22" width="174" height="104">
                    <div className="w-full h-full bg-[#050505] p-2 flex flex-col font-mono text-[5px] text-zinc-400 select-none relative overflow-hidden">
                      {/* Top Bar */}
                      <div className="flex items-center justify-between border-b border-zinc-900 pb-1 mb-1.5">
                        <div className="flex gap-1">
                          <span className="w-1 h-1 rounded-full bg-red-500/60" />
                          <span className="w-1 h-1 rounded-full bg-yellow-500/60" />
                          <span className="w-1 h-1 rounded-full bg-green-500/60" />
                        </div>
                        <span className="text-[4px] text-zinc-600">workspace.ts — system</span>
                        <span className="text-[3px] text-zinc-700">12:00 AM</span>
                      </div>

                      {/* Code editor mock text */}
                      <div className="flex-1 space-y-0.5 leading-[1.3] text-zinc-500 text-[4.5px]">
                        <div><span className="text-sage">import</span> &#123; <span className="text-white">Gemini</span> &#125; <span className="text-sage">from</span> <span className="text-yellow-600">"@google/genai"</span>;</div>
                        <div><span className="text-zinc-600">// Building artificial leverage</span></div>
                        <div><span className="text-sage">const</span> <span className="text-white">agent</span> = <span className="text-sage">new</span> <span className="text-white">Workspace</span>(&#123;</div>
                        <div className="pl-2">stiffness: <span className="text-white">35</span>,</div>
                        <div className="pl-2">neuralMap: <span className="text-emerald-500">true</span></div>
                        <div>&#125;);</div>
                        
                        {/* Interactive Blinking Cursor */}
                        <div className="flex items-center gap-0.5 pt-1">
                          <span className="text-zinc-600">$ npx run build</span>
                          <motion.span 
                            className="w-[1.5px] h-[6px] bg-sage"
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ repeat: Infinity, duration: 1, ease: "steps(2)" }}
                          />
                        </div>
                      </div>

                      {/* Glowing ambient background code pattern on active screen */}
                      <div className="absolute right-1 bottom-1 w-14 h-14 opacity-25">
                        <svg className="w-full h-full text-sage" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" className="animate-spin" style={{ animationDuration: '40s' }} />
                          <path d="M20,50 L80,50 M50,20 L50,80" stroke="currentColor" strokeWidth="0.5" />
                          <motion.circle cx="50" cy="50" r="6" fill="currentColor" animate={{ scale: [1, 1.4, 1] }} transition={{ repeat: Infinity, duration: 2 }} />
                        </svg>
                      </div>
                    </div>
                  </foreignObject>

                  {/* Metal keyboard frame bezel hinge base */}
                  <path d="M 20,134 L 220,134 L 232,148 Q 234,150 230,150 L 10,150 Q 6,150 8,148 Z" fill="#2d2d30" stroke="#18181b" strokeWidth="0.75" />
                  {/* Subtle trackpad */}
                  <rect x="100" y="142" width="40" height="7" rx="1.5" fill="#222224" stroke="#18181b" strokeWidth="0.25" />
                  {/* Keyboard keys contour */}
                  <rect x="34" y="136" width="172" height="5" fill="#18181b" />
                </svg>
              </motion.div>

              {/* ----------------------------------------------------
                  03: SKETCHBOOK (Brand Design - Bottom Left)
                  ---------------------------------------------------- */}
              <motion.div 
                className="absolute bottom-[4%] left-[6%] w-48 h-36 z-20 cursor-pointer"
                onPointerOver={() => setActiveId("sketchbook")}
                animate={{ 
                  scale: activeId === "sketchbook" ? 1.05 : 1,
                }}
                style={{
                  rotate: -12,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Dynamic Sketchbook shadow */}
                <motion.div 
                  className="absolute inset-1 bg-black/75 rounded-lg blur-md z-0 pointer-events-none" 
                  style={{ x: shadowX, y: shadowY }}
                />

                {/* Open Sketchbook Graphic */}
                <svg className="w-full h-full text-[#faf6f0] drop-shadow-xl relative z-10" viewBox="0 0 160 120">
                  {/* Leather Cover spine */}
                  <rect x="4" y="6" width="152" height="108" rx="4" fill="#1c1917" />
                  
                  {/* Dot Grid Page Left */}
                  <rect x="10" y="10" width="68" height="100" rx="2" fill="#faf6f0" />
                  {/* Spine Ring Bindings */}
                  <rect x="78" y="10" width="4" height="100" fill="#27272a" />
                  
                  {/* Dot Grid Page Right */}
                  <rect x="82" y="10" width="68" height="100" rx="2" fill="#fdfbf7" />

                  {/* Left Page content: Golden Proportions, alignment guides */}
                  <circle cx="44" cy="60" r="18" stroke="#d4d4d8" strokeWidth="0.5" fill="none" strokeDasharray="1 1" />
                  <circle cx="44" cy="60" r="11" stroke="#d4d4d8" strokeWidth="0.5" fill="none" />
                  <line x1="18" y1="60" x2="70" y2="60" stroke="#e4e4e7" strokeWidth="0.3" />
                  <line x1="44" y1="30" x2="44" y2="90" stroke="#e4e4e7" strokeWidth="0.3" />
                  
                  {/* Geometric Drafting Mark */}
                  <path d="M 38,54 L 50,54 L 44,66 Z" fill="none" stroke="var(--color-sage)" strokeWidth="1" />
                  <text x="24" y="24" className="font-mono text-[4px] fill-zinc-400 tracking-wider">FIG_03: BRAND_GRID</text>

                  {/* Right Page Content: Typography Layout / Logo Draft */}
                  <text x="92" y="32" className="font-serif text-[10px] fill-zinc-800 tracking-tight">KALE</text>
                  <text x="92" y="44" className="font-sans font-light text-[5px] fill-zinc-400 tracking-widest">DESIGN LAB</text>
                  <line x1="92" y1="50" x2="140" y2="50" stroke="var(--color-sage)" strokeWidth="0.5" />
                  
                  {/* Micro typography construction layout lines */}
                  <line x1="92" y1="23" x2="140" y2="23" stroke="#e4e4e7" strokeWidth="0.25" strokeDasharray="1 1" />
                  <line x1="92" y1="35" x2="140" y2="35" stroke="#e4e4e7" strokeWidth="0.25" strokeDasharray="1 1" />
                  
                  <text x="92" y="80" className="font-mono text-[4px] fill-zinc-400 max-w-[50px] leading-normal">
                    "Minimalism is not the lack of something. It is the perfect amount of it."
                  </text>
                </svg>
              </motion.div>

              {/* ----------------------------------------------------
                  04: HEADPHONES (AI Music - Top Right / Middle Right)
                  ---------------------------------------------------- */}
              <motion.div 
                className="absolute top-[18%] right-[6%] w-32 h-32 z-20 cursor-pointer"
                onPointerOver={() => setActiveId("headphones")}
                animate={{ 
                  scale: activeId === "headphones" ? 1.05 : 1,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Dynamic Headphones shadow */}
                <motion.div 
                  className="absolute inset-4 bg-black/60 rounded-full blur-md z-0 pointer-events-none" 
                  style={{ x: shadowX, y: shadowY }}
                />

                {/* Handcrafted Over-ear Headphones SVG */}
                <svg className="w-full h-full text-zinc-800 drop-shadow-xl relative z-10" viewBox="0 0 100 100">
                  {/* Headband arch */}
                  <path d="M 20,50 A 30,30 0 0,1 80,50" fill="none" stroke="#27272a" strokeWidth="4.5" strokeLinecap="round" />
                  <path d="M 22,50 A 28,28 0 0,1 78,50" fill="none" stroke="#52525b" strokeWidth="1" strokeLinecap="round" />
                  
                  {/* Metal band adjusters */}
                  <line x1="18" y1="46" x2="14" y2="58" stroke="#71717a" strokeWidth="2.5" />
                  <line x1="82" y1="46" x2="86" y2="58" stroke="#71717a" strokeWidth="2.5" />

                  {/* Left Ear Cup */}
                  <rect x="6" y="54" width="14" height="26" rx="7" fill="#18181b" stroke="#27272a" strokeWidth="1" />
                  {/* Left Ear Cushion pad */}
                  <rect x="18" y="57" width="4" height="20" rx="2" fill="#09090b" />
                  
                  {/* Right Ear Cup */}
                  <rect x="80" y="54" width="14" height="26" rx="7" fill="#18181b" stroke="#27272a" strokeWidth="1" />
                  {/* Right Ear Cushion pad */}
                  <rect x="78" y="57" width="4" height="20" rx="2" fill="#09090b" />

                  {/* Small gold connectors */}
                  <circle cx="13" cy="50" r="1.5" fill="#d97706" />
                  <circle cx="87" cy="50" r="1.5" fill="#d97706" />

                  {/* ACTIVE MINIMAL WAVEFORM (Displays and animates when headphones are hovered) */}
                  {activeId === "headphones" && (
                    <g transform="translate(28, 58)">
                      {[...Array(5)].map((_, idx) => (
                        <motion.rect
                          key={idx}
                          x={idx * 9}
                          y={15}
                          width="2"
                          height="10"
                          rx="1"
                          fill="var(--color-sage)"
                          animate={{
                            height: [4, 18, 6, 12, 4],
                            y: [18, 11, 17, 14, 18]
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.8 + idx * 0.15,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </g>
                  )}
                </svg>
              </motion.div>

              {/* ----------------------------------------------------
                  05: FINANCIAL REPORTS, CHART, MECHANICAL PENCIL
                  (Financial Markets / BFM - Bottom Right)
                  ---------------------------------------------------- */}
              <motion.div 
                className="absolute bottom-[2%] right-[8%] w-52 h-40 z-20 cursor-pointer"
                onPointerOver={() => setActiveId("finance")}
                animate={{ 
                  scale: activeId === "finance" ? 1.04 : 1,
                }}
                style={{
                  rotate: 8,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Dynamic Paper Stack shadow */}
                <motion.div 
                  className="absolute inset-2 bg-black/75 rounded-lg blur-md z-0 pointer-events-none" 
                  style={{ x: shadowX, y: shadowY }}
                />

                {/* Handcrafted Stacked Papers SVG */}
                <svg className="w-full h-full text-white relative z-10" viewBox="0 0 160 120">
                  {/* Underneath page offset */}
                  <rect x="14" y="16" width="126" height="94" rx="2" fill="#e4e4e7" transform="rotate(-3 77 63)" />
                  
                  {/* Top White Paper page */}
                  <rect x="12" y="12" width="126" height="94" rx="2" fill="#fafafa" stroke="#e4e4e7" strokeWidth="0.5" />
                  
                  {/* Financial Grid lines */}
                  <line x1="24" y1="28" x2="124" y2="28" stroke="#f4f4f5" strokeWidth="1" />
                  <line x1="24" y1="44" x2="124" y2="44" stroke="#f4f4f5" strokeWidth="1" />
                  <line x1="24" y1="60" x2="124" y2="60" stroke="#f4f4f5" strokeWidth="1" />
                  <line x1="24" y1="76" x2="124" y2="76" stroke="#f4f4f5" strokeWidth="1" />
                  
                  {/* Small Bar Chart Graphic */}
                  <rect x="26" y="80" width="8" height="12" fill="#e4e4e7" />
                  <rect x="38" y="74" width="8" height="18" fill="#d4d4d8" />
                  <rect x="50" y="66" width="8" height="26" fill="var(--color-sage)" />
                  <rect x="62" y="70" width="8" height="22" fill="#e4e4e7" />
                  <rect x="74" y="60" width="8" height="32" fill="var(--color-sage)" />
                  
                  {/* Financial Trend curve */}
                  <motion.path
                    d="M 28,48 Q 50,30 80,45 T 122,25"
                    fill="none"
                    stroke="#a1a1aa"
                    strokeWidth="0.75"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: activeId === "finance" ? 1 : 0.6 }}
                    transition={{ duration: 1.2 }}
                  />

                  {/* Micro Stock indices */}
                  <text x="24" y="24" className="font-mono text-[4.5px] fill-zinc-400 tracking-wider">BFM_LEDGER // PORTFOLIO_INDEX</text>
                  <text x="96" y="24" className="font-mono text-[4px] fill-sage/80 font-bold">+1.618%</text>

                  {/* PREMIUM MECHANICAL PENCIL placed naturally over the paper */}
                  <g transform="translate(110, 50) rotate(-45)">
                    {/* Dark matte body */}
                    <rect x="0" y="0" width="4" height="60" rx="1" fill="#18181b" stroke="#27272a" strokeWidth="0.25" />
                    {/* Metal clip */}
                    <rect x="-1" y="8" width="1.5" height="12" fill="#d4d4d8" />
                    {/* Tip cone */}
                    <path d="M 0,56 L 2,63 L 4,56 Z" fill="#d4d4d8" />
                    {/* Graphite lead */}
                    <line x1="2" y1="63" x2="2" y2="66" stroke="#52525b" strokeWidth="0.8" />
                    {/* Eraser head */}
                    <rect x="0.5" y="-3" width="3" height="4" fill="#a1a1aa" />
                  </g>
                </svg>
              </motion.div>

              {/* ----------------------------------------------------
                  06: NOTEBOOK WITH HANDWRITTEN IDEAS
                  (Random Ideas / Creative Blueprint - Bottom Center)
                  ---------------------------------------------------- */}
              <motion.div 
                className="absolute bottom-[2%] left-[32%] w-44 h-32 z-20 cursor-pointer"
                onPointerOver={() => setActiveId("notebook")}
                animate={{ 
                  scale: activeId === "notebook" ? 1.05 : 1,
                }}
                style={{
                  rotate: 5,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Notebook shadow */}
                <motion.div 
                  className="absolute inset-1 bg-black/60 rounded-lg blur-md z-0 pointer-events-none" 
                  style={{ x: shadowX, y: shadowY }}
                />

                {/* Handcrafted Notebook SVG */}
                <svg className="w-full h-full text-[#fbfaf7] drop-shadow-lg relative z-10" viewBox="0 0 140 100">
                  {/* Leather notebook cover (warm brown/terracotta) */}
                  <rect x="4" y="6" width="132" height="88" rx="3" fill="#5c4033" />
                  
                  {/* Left lined page */}
                  <rect x="8" y="10" width="60" height="80" rx="1.5" fill="#fdfcf7" />
                  {/* Right lined page */}
                  <rect x="72" y="10" width="60" height="80" rx="1.5" fill="#fdfcf7" />
                  
                  {/* Middle binding seam */}
                  <line x1="70" y1="10" x2="70" y2="90" stroke="#d4d4d8" strokeWidth="1" />
                  
                  {/* Lined pages lines */}
                  {[...Array(6)].map((_, idx) => (
                    <React.Fragment key={idx}>
                      <line x1="12" y1={20 + idx * 10} x2="62" y2={20 + idx * 10} stroke="#e4e4e7" strokeWidth="0.5" />
                      <line x1="78" y1={20 + idx * 10} x2="128" y2={20 + idx * 10} stroke="#e4e4e7" strokeWidth="0.5" />
                    </React.Fragment>
                  ))}
                  
                  {/* Handwritten ink scribbles */}
                  <path d="M 14,24 Q 22,23 30,24 T 44,23 T 58,25" fill="none" stroke="#2563eb" strokeWidth="0.75" opacity="0.7" />
                  <path d="M 16,34 Q 24,35 34,33 T 48,34" fill="none" stroke="#2563eb" strokeWidth="0.75" opacity="0.7" />
                  <path d="M 14,54 C 20,53 28,55 38,53 C 44,53 50,56 58,54" fill="none" stroke="#2563eb" strokeWidth="0.75" opacity="0.7" />
                  
                  <path d="M 80,24 Q 92,25 104,23 T 124,24" fill="none" stroke="#2563eb" strokeWidth="0.75" opacity="0.7" />
                  {/* Small hand-drawn star */}
                  <path d="M 96,44 L 102,44 L 99,38 Z" fill="none" stroke="#d97706" strokeWidth="0.75" />
                  <line x1="99" y1="44" x2="99" y2="48" stroke="#d97706" strokeWidth="0.75" />
                  
                  <text x="80" y="64" className="font-mono text-[4px] fill-zinc-400">ideas_draft_v1</text>
                </svg>
              </motion.div>
            </div>
          </div>

        </div>

        {/* Mobile View: Vertical list of premium cards (Hidden on Desktop) */}
        <div className="block md:hidden space-y-6">
          {Object.entries(ARTIFACTS).map(([key, artifact]) => {
            const IconComponent = getIconComponent(key);
            return (
              <motion.div 
                key={artifact.id}
                whileTap={{ scale: 0.98, filter: 'brightness(1.15)' }}
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.vibrate) {
                    navigator.vibrate(8);
                  }
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="glass-panel p-5 border border-hairline/25 bg-[#0c0a08]/90 rounded-2xl flex flex-col gap-3 relative cursor-pointer"
              >
                {/* Decorative border highlight */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-sage/35 to-transparent" />
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sage">
                    <IconComponent className="w-[23px] h-[23px]" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[9px] text-sage/85 bg-sage/10 border border-sage/20 rounded-full px-2 py-0.5 w-fit">
                      No. {artifact.id}
                    </span>
                    <h3 className="font-serif text-xl font-light tracking-tight text-white leading-none">
                      {artifact.title}
                    </h3>
                  </div>
                </div>

                <p className="font-mono text-[9px] uppercase tracking-wider text-sage/75 font-medium italic">
                  "{artifact.subtitle}"
                </p>

                <p className="font-sans text-sm text-zinc-300/90 leading-relaxed font-light mt-0.5">
                  {artifact.story}
                </p>

                {artifact.spec && (
                  <div className="mt-3 pt-3 border-t border-hairline/10 flex flex-wrap gap-2">
                    {artifact.spec.split(' / ').map((specTag, sIdx) => (
                      <span 
                        key={sIdx}
                        className="font-mono text-[9px] text-zinc-400 tracking-wider bg-white/[0.02] border border-white/10 rounded-lg px-2.5 py-1 backdrop-blur-md"
                      >
                        {specTag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </AnimatedSection>
  );
}
