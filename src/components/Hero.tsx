import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ParallaxElement } from './SpringParallax';

// ----------------------------------------------------
// Reusable Premium Apple-Style Glass Button
// ----------------------------------------------------
interface PremiumGlassButtonProps {
  href: string;
  children: React.ReactNode;
  download?: boolean;
}

function PremiumGlassButton({ href, children, download }: PremiumGlassButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    
    x.set(mouseX * 0.25);
    y.set(mouseY * 0.25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      target={download ? "_blank" : undefined}
      rel={download ? "noopener noreferrer" : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="group relative px-8 py-4 rounded-full border border-hairline bg-white/[0.03] backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-ink/40 hover:bg-white/[0.08] pointer-events-auto inline-flex items-center justify-center min-w-[180px]"
    >
      <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
      <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-ink transition-all duration-300 group-hover:tracking-[0.28em] group-hover:text-white z-10">
        {children}
      </span>
    </motion.a>
  );
}

// ----------------------------------------------------
// Interactive Curiosity Cabinet Row Component
// ----------------------------------------------------
interface ExpandedBlock {
  label: string;
  value: string;
}

interface CuriosityRowProps {
  id: string;
  title: string;
  description: string;
  index: number;
  hoverVisual: React.ReactNode;
  customStyle?: React.CSSProperties;
  expandedContent: ExpandedBlock[];
  isExpanded: boolean;
  isDisabled: boolean;
  onToggle: () => void;
}

function CuriosityCabinetRow({ id, title, description, index, hoverVisual, customStyle, expandedContent, isExpanded, isDisabled, onToggle }: CuriosityRowProps) {
  const [isHovered, setIsHovered] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  // Mouse coords for glow and subtle parallax
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 22 });
  const springY = useSpring(y, { stiffness: 120, damping: 22 });

  // 2-4px maximum parallax for the glass panel
  const glassParallaxX = useTransform(springX, (val) => val * 0.22);
  const glassParallaxY = useTransform(springY, (val) => val * 0.22);

  // Radial glow coords
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    
    // Limits the raw tracking coordinates
    x.set(mouseX * 0.08);
    y.set(mouseY * 0.1);

    const pctX = ((e.clientX - rect.left) / rect.width) * 100;
    const pctY = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x: pctX, y: pctY });
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  // Cooldown and observer refs
  const [canObserve, setCanObserve] = useState(false);
  const expandedPanelRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll expanded card into viewport center
  useEffect(() => {
    if (isExpanded && rowRef.current) {
      setTimeout(() => {
        rowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [isExpanded]);

  // Handle intersection and delayed collapse
  useEffect(() => {
    if (isExpanded) {
      const timer = setTimeout(() => {
        setCanObserve(true);
      }, 1500); // 1.5s cooldown
      return () => clearTimeout(timer);
    } else {
      setCanObserve(false);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }
  }, [isExpanded]);

  useEffect(() => {
    if (!isExpanded || !canObserve || !expandedPanelRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // User re-entered the panel: cancel any pending collapse
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
              timeoutRef.current = null;
            }
          } else {
            // User has scrolled completely past the panel (completely outside viewport)
            // Start a 1.2s delayed collapse
            if (!timeoutRef.current) {
              timeoutRef.current = setTimeout(() => {
                onToggle(); // Close panel
                timeoutRef.current = null;
              }, 1200);
            }
          }
        });
      },
      {
        threshold: 0.0, // Fires immediately when 100% off-screen
      }
    );

    observer.observe(expandedPanelRef.current);
    return () => {
      observer.disconnect();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [isExpanded, canObserve, onToggle]);

  const easing = [0.16, 1, 0.3, 1] as const;

  return (
    <motion.div
      ref={rowRef}
      className="relative w-full border-b border-hairline/60 pointer-events-auto group overflow-hidden cursor-pointer"
      onPointerOver={() => !isDisabled && setIsHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={isExpanded ? undefined : onToggle}
      initial={{ opacity: 0, y: 50, filter: 'blur(10px)', clipPath: 'inset(100% 0 0 0)' }}
      animate={{
        opacity: isDisabled ? 0.20 : 1,
        y: isDisabled ? 28 : 0,
        filter: 'blur(0px)',
        clipPath: 'inset(0% 0 0 0)',
      }}
      style={{ pointerEvents: isDisabled ? 'none' : 'auto' }}
      transition={{
        opacity: { duration: 0.6, ease: easing },
        y: isDisabled
          ? { duration: 0.6, ease: easing }
          : { delay: 0.5 + index * 0.12, duration: 1.2, ease: easing },
        filter: { delay: 0.5 + index * 0.12, duration: 1.2, ease: easing },
        clipPath: { delay: 0.5 + index * 0.12, duration: 1.2, ease: easing },
      }}
    >
      {/* Row Hover Glow Effect */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: isHovered && !isExpanded ? 1 : 0,
          background: `radial-gradient(circle 260px at ${glowPos.x}% ${glowPos.y}%, rgba(255,255,255,0.04), transparent 70%)`,
        }}
      />

      {/* Row Hover Editorial Underline */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-sage"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered && !isExpanded ? 1 : 0 }}
        style={{ originX: 0 }}
        transition={{ duration: 0.8, ease: easing }}
      />

      {/* Row Hover Visual SVG Artwork */}
      <AnimatePresence>
        {isHovered && !isExpanded && (
          <motion.div
            className="absolute inset-y-0 right-0 left-0 md:left-auto md:w-1/2 pointer-events-none overflow-hidden flex items-center justify-end z-0"
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(5px)' }}
            animate={{ opacity: 0.08, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(5px)' }}
            transition={{ duration: 0.4, ease: easing }}
          >
            {hoverVisual}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Row Header ── */}
      <motion.div
        className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-24 lg:gap-x-28 items-start px-4 w-full"
        animate={{ y: isHovered && !isExpanded ? -3 : 0 }}
        transition={{ duration: 0.35, ease: easing }}
        style={{ paddingTop: '2.5rem', paddingBottom: isExpanded ? '1.5rem' : '2.5rem' }}
      >
        <div className="md:col-span-5 flex items-baseline gap-6 md:gap-10">
          <span className="font-sans text-[11px] text-dim/60 tracking-wider font-medium">No. {id}</span>
          <motion.h3
            className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-ink/80 group-hover:text-ink transition-colors duration-300"
            animate={{
              scale: isHovered && !isExpanded ? 1.01 : 1,
            }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          >
            {title}
          </motion.h3>
        </div>

        <div className="md:col-span-7 flex items-center justify-between">
          <motion.p
            className="font-sans text-xs md:text-sm leading-relaxed text-dim max-w-[420px]"
            animate={{ opacity: isHovered && !isExpanded ? 1 : isExpanded ? 0.65 : 0.4, x: isHovered && !isExpanded ? 8 : 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            style={customStyle}
          >
            {description}
          </motion.p>

          <motion.span
            className="ml-6 font-sans text-sm text-dim/50 select-none flex-shrink-0"
            animate={{ rotate: isExpanded ? 45 : isHovered ? 15 : 0, opacity: isExpanded ? 0.85 : isHovered ? 0.7 : 0.35 }}
            transition={{ duration: 0.5, ease: easing }}
          >
            ↗
          </motion.span>
        </div>
      </motion.div>

      {/* ── Expanded Premium Glass Journal Panel ── */}
      <motion.div
        className="relative z-10 overflow-hidden"
        initial={false}
        animate={{ 
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0
        }}
        transition={{ 
          height: { duration: 0.75, ease: easing },
          opacity: { duration: 0.45, ease: 'easeOut' }
        }}
      >
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              ref={expandedPanelRef}
              initial={{ scale: 0.98 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.98 }}
              style={{ x: glassParallaxX, y: glassParallaxY }}
              transition={{ duration: 0.75, ease: easing }}
              className="mx-1 md:mx-6 my-6 p-6 md:p-14 rounded-[28px] relative overflow-hidden bg-[#0c0c0c]/65 border border-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl pointer-events-auto flex flex-col"
            >
              {/* Subtle inner highlight */}
              <div className="absolute inset-0 rounded-[27px] pointer-events-none bg-gradient-to-b from-white/[0.06] to-transparent" />
              
              {/* Accent color radial glow (very subtle, low opacity) */}
              <div className="absolute -top-1/4 left-1/4 w-1/2 h-1/2 rounded-full bg-sage/5 blur-[90px] pointer-events-none" />

              {/* ← Back to Curiosity Premium Ghost Button */}
              <motion.button
                type="button"
                className="lg:absolute lg:top-6 lg:right-8 relative my-8 w-fit self-center lg:self-auto lg:my-0 group/back flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/15 bg-[#0c0c0c]/90 backdrop-blur-md text-xs md:text-sm text-dim/80 hover:text-white hover:bg-white/5 hover:border-white/20 transition-all duration-300 pointer-events-auto z-20 font-sans tracking-wide shadow-md"
                onClick={(e) => { e.stopPropagation(); onToggle(); }}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: easing, delay: 0.15 }}
              >
                <span className="font-mono text-sm transition-transform duration-300 ease-out group-hover/back:-translate-x-1">
                  ←
                </span>
                <span>
                  Back to Curiosity
                </span>
              </motion.button>

              {/* Content blocks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 w-full pr-2 md:pr-12">
                {expandedContent.map((block, i) => (
                  <motion.div
                    key={block.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.55, ease: easing, delay: 0.2 + i * 0.05 }}
                    className="flex flex-col gap-2"
                  >
                    <motion.span
                      className="block font-sans text-xs md:text-sm font-semibold tracking-wider text-sage/75 mb-1 cursor-pointer transition-colors duration-300 hover:text-sage"
                    >
                      {block.label}
                    </motion.span>
                    <p className="font-sans text-base md:text-[18px] leading-[1.8] text-dim/85 font-light tracking-normal max-w-xl">
                      {block.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// ----------------------------------------------------
// CuriosityCabinetSection — manages shared expand state
// ----------------------------------------------------
interface BeyondWorkRow {
  id: string;
  title: string;
  description: string;
  hoverVisual: React.ReactNode;
  customStyle?: React.CSSProperties;
  expandedContent: ExpandedBlock[];
}

function CuriosityCabinetSection({ indexRows }: { indexRows: BeyondWorkRow[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const initialScrollY = useRef<number | null>(null);

  const toggle = useCallback((id: string) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(8);
    }
    setExpandedId(prev => {
      const next = prev === id ? null : id;
      if (next !== null) {
        initialScrollY.current = window.scrollY;
      } else {
        initialScrollY.current = null;
      }
      return next;
    });
  }, []);

  // Escape key closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setExpandedId(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);



  return (
    <div className="relative flex flex-col mb-16 md:pl-24">
      {/* Soft page dim & blur overlay behind selected card */}
      <AnimatePresence>
        {expandedId && (
          <motion.div
            className="fixed inset-0 bg-black/35 backdrop-blur-[4px] z-[5] pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-[6]">
        {indexRows.map((row, idx) => (
          <CuriosityCabinetRow
            key={row.id}
            id={row.id}
            title={row.title}
            description={row.description}
            index={idx}
            hoverVisual={row.hoverVisual}
            customStyle={row.customStyle}
            expandedContent={row.expandedContent}
            isExpanded={expandedId === row.id}
            isDisabled={expandedId !== null && expandedId !== row.id}
            onToggle={() => toggle(row.id)}
          />
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// Main Hero Section
// ----------------------------------------------------
export function Hero() {

  // Define custom hover interactive components for each item
  const cinematographyVisual = (
    <div className="relative w-full h-full flex items-center justify-end pr-12">
      <svg className="w-48 h-48 text-dim/20 pointer-events-none" viewBox="0 0 200 200">
        <motion.circle 
          cx="100" 
          cy="100" 
          r="80" 
          stroke="currentColor" 
          strokeWidth="0.5" 
          fill="none" 
          strokeDasharray="4 4" 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        />
        <circle cx="100" cy="100" r="4" fill="currentColor" className="animate-pulse" />
        <path d="M 100,0 L 100,25 M 100,175 L 100,200 M 0,100 L 25,100 M 175,100 L 200,100" stroke="currentColor" strokeWidth="0.5" />
        <text x="35" y="105" className="font-mono text-[7px] tracking-widest fill-dim/60">85mm</text>
        <text x="135" y="105" className="font-mono text-[7px] tracking-widest fill-dim/60">F/1.4</text>
        <text x="82" y="155" className="font-mono text-[6px] tracking-widest fill-red-500/80 font-bold animate-pulse">● REC</text>
      </svg>
    </div>
  );

  const aiProductsVisual = (
    <div className="relative w-full h-full flex items-center justify-end pr-12">
      <svg className="w-48 h-48 text-dim/20 pointer-events-none" viewBox="0 0 200 200">
        <motion.circle cx="40" cy="60" r="3" fill="currentColor" animate={{ x: [0, 8, -5, 0], y: [0, -10, 6, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }} />
        <motion.circle cx="160" cy="50" r="2.5" fill="currentColor" animate={{ x: [0, -12, 4, 0], y: [0, 8, -6, 0] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} />
        <motion.circle cx="100" cy="100" r="5" fill="var(--color-sage)" className="opacity-80" animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} />
        <motion.circle cx="60" cy="140" r="3.5" fill="currentColor" animate={{ x: [0, 10, -8, 0], y: [0, -6, 10, 0] }} transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }} />
        <motion.circle cx="140" cy="150" r="3" fill="currentColor" animate={{ x: [0, -6, 8, 0], y: [0, 10, -5, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} />
        
        <line x1="100" y1="100" x2="40" y2="60" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" className="opacity-40" />
        <line x1="100" y1="100" x2="160" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" className="opacity-40" />
        <line x1="100" y1="100" x2="60" y2="140" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" className="opacity-40" />
        <line x1="100" y1="100" x2="140" y2="150" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" className="opacity-40" />
        
        <line x1="40" y1="60" x2="160" y2="50" stroke="currentColor" strokeWidth="0.3" className="opacity-20" />
        <line x1="60" y1="140" x2="140" y2="150" stroke="currentColor" strokeWidth="0.3" className="opacity-20" />
      </svg>
    </div>
  );

  const brandDesignVisual = (
    <div className="relative w-full h-full flex items-center justify-end pr-12">
      <svg className="w-48 h-48 text-dim/25 pointer-events-none" viewBox="0 0 200 200">
        <rect x="20" y="38" width="160" height="124" stroke="currentColor" strokeWidth="0.5" fill="none" className="opacity-40" />
        <line x1="20" y1="38" x2="180" y2="162" stroke="currentColor" strokeWidth="0.3" className="opacity-30" />
        <line x1="20" y1="162" x2="180" y2="38" stroke="currentColor" strokeWidth="0.3" className="opacity-30" />
        <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.5" fill="none" className="opacity-30" />
        <circle cx="100" cy="100" r="37.1" stroke="currentColor" strokeWidth="0.5" fill="none" className="opacity-25" />
        <circle cx="100" cy="100" r="22.9" stroke="currentColor" strokeWidth="0.5" fill="none" className="opacity-20" />
        <text x="25" y="32" className="font-mono text-[6px] tracking-widest fill-dim/60">GRID 1.618</text>
        <text x="145" y="172" className="font-mono text-[6px] tracking-widest fill-dim/60">W: 160.0</text>
        <text x="92" y="93" className="font-mono text-[5px] fill-sage/80 font-bold">Ø R_GOLD</text>
      </svg>
    </div>
  );

  const aiMusicVisual = (
    <div className="relative w-full h-full flex items-center justify-end pr-12">
      <svg className="w-48 h-48 text-dim/20 pointer-events-none" viewBox="0 0 200 200">
        <g transform="translate(40, 75)">
          {[...Array(12)].map((_, idx) => {
            const baseHeight = [20, 45, 15, 35, 50, 25, 40, 10, 30, 48, 15, 25][idx];
            return (
              <motion.rect
                key={idx}
                x={idx * 10}
                y={50 - baseHeight}
                width="4"
                height={baseHeight}
                rx="2"
                fill="currentColor"
                className="opacity-75"
                animate={{
                  height: [baseHeight, baseHeight * 0.3, baseHeight * 1.3, baseHeight],
                  y: [50 - baseHeight, 50 - baseHeight * 0.3, 50 - baseHeight * 1.3, 50 - baseHeight]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.4 + (idx % 3) * 0.4,
                  ease: "easeInOut"
                }}
              />
            );
          })}
        </g>
        <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="0.3" fill="none" className="opacity-20 animate-pulse" />
      </svg>
    </div>
  );

  const financialMarketsVisual = (
    <div className="relative w-full h-full flex items-center justify-end pr-12">
      <svg className="w-48 h-48 text-dim/20 pointer-events-none" viewBox="0 0 200 200">
        <line x1="20" y1="50" x2="180" y2="50" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" className="opacity-20" />
        <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" className="opacity-20" />
        <line x1="20" y1="150" x2="180" y2="150" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" className="opacity-20" />
        
        <motion.path
          d="M 20,140 Q 50,110 70,125 T 120,70 T 150,90 T 180,45"
          fill="none"
          stroke="var(--color-sage)"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        />
        
        <motion.circle
          cx="180"
          cy="45"
          r="3"
          fill="var(--color-sage)"
          animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0.2, 0.8] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
        
        <text x="25" y="45" className="font-mono text-[5px] fill-dim/60">NYSE INDEX +1.618%</text>
        <text x="132" y="162" className="font-mono text-[5px] fill-dim/60">MKT_DAT_05</text>
      </svg>
    </div>
  );

  const indexRows: BeyondWorkRow[] = [
    {
      id: "01",
      title: "Cinematography",
      description: "I've always been fascinated by how a single shot can tell an entire story. Directing a film someday is still on my bucket list.",
      hoverVisual: cinematographyVisual,
      customStyle: { color: "#efeaea", fontWeight: "normal" } as React.CSSProperties,
      expandedContent: [
        { label: "Favorite director", value: "Denis Villeneuve. The way he uses scale, shadows, and silence to build dread and awe is absolute masterclass." },
        { label: "Current obsession", value: "Negative fill. Finding ways to shape natural window light by blocking it, rather than adding more lamps." },
        { label: "Dream project", value: "A neon-drenched neo-noir short film set in the monsoon rains of Mumbai." },
        { label: "Movies I never get tired of", value: "Blade Runner 2049, Interstellar, and Tumbbad. I watch them just for the framing." },
        { label: "One random fact", value: "I can't watch a movie casually anymore. I'm always looking at where the key light is coming from." }
      ]
    },
    {
      id: "02",
      title: "AI Products",
      description: "I love trying new AI tools just to see what's possible. Most experiments stay experiments, but the good ones become real projects.",
      hoverVisual: aiProductsVisual,
      customStyle: { color: "#fff3f3" } as React.CSSProperties,
      expandedContent: [
        { label: "Currently building", value: "A lightweight playground that lets you drag, drop, and chain different LLMs to test prompts side-by-side." },
        { label: "Favorite AI tool", value: "Cursor. It completely removed the boring boilerplate and let me focus purely on the logic and flow of building." },
        { label: "Latest experiment", value: "An automated script that takes my rough audio voice notes and translates them into formatted markdown task lists." },
        { label: "Biggest lesson", value: "Prompting is cool, but robust error handling and fallback UI are what actually make an AI experiment feel like a real product." },
        { label: "What's next", value: "Combining local open-source models with web browser automation to run simple research loops while I sleep." }
      ]
    },
    {
      id: "03",
      title: "Brand Design",
      description: "I enjoy making things look clean, modern, and memorable. If something feels 'almost right,' I'll probably spend another hour fixing it.",
      hoverVisual: brandDesignVisual,
      customStyle: { color: "#f9ebeb" } as React.CSSProperties,
      expandedContent: [
        { label: "Current style", value: "Neo-brutalist layouts with delicate, high-contrast serif typography. Editorial structure meets modern digital design." },
        { label: "Favorite font", value: "Neue Haas Grotesk. It's clean, timeless, and behaves perfectly at any weight." },
        { label: "Design philosophy", value: "Good design shouldn't demand attention. It should feel so natural that you only notice it when it's gone." },
        { label: "Things I always notice", value: "Misaligned letter spacing in restaurant menus and websites that use pure black (#000) for body text. It hurts my eyes." },
        { label: "Biggest design mistake", value: "Trying to use too many trendy elements at once. Simple layout and strong hierarchy always win over cool gradients." }
      ]
    },
    {
      id: "04",
      title: "AI Music",
      description: "Sometimes an idea doesn't need a camera or a keyboard. Exploring AI music lets me experiment with creativity in a completely different way.",
      hoverVisual: aiMusicVisual,
      customStyle: { color: "#eae5e0" } as React.CSSProperties,
      expandedContent: [
        { label: "Current playlist", value: "Lo-fi beats mixed with generative modular synth soundscapes that loop endlessly." },
        { label: "Favorite tool", value: "Udio. The vocal generation and instrument separation are scary good." },
        { label: "Latest experiment", value: "Generating cinematic background music for my video drafts based on the text prompt of the script's mood." },
        { label: "Why I started", value: "I don't play any instruments, but I always had melodies in my head. AI music tools finally gave me a way to hear them." },
        { label: "Random thought", value: "I wonder if we'll ever have AI music that adapts dynamically to our heart rate or focus levels in real time." }
      ]
    },
    {
      id: "05",
      title: "Financial Markets",
      description: "Finance is what I'm studying, but I'm just as curious about how business, technology, and creativity come together to solve real problems.",
      hoverVisual: financialMarketsVisual,
      customStyle: { color: "#eae6e0" } as React.CSSProperties,
      expandedContent: [
        { label: "Currently reading", value: "The Most Important Thing by Howard Marks. It changes how you think about risk and market cycles." },
        { label: "Favorite investor", value: "Stanley Druckenmiller. His focus on liquidity and willingness to completely change his mind when the facts change is legendary." },
        { label: "Market philosophy", value: "Don't try to predict the future. Focus on understanding the present, managing downside risk, and surviving the cycles." },
        { label: "Current goal", value: "Building a personal dashboard to track macro indicators and visualize historical market trends side-by-side." },
        { label: "What fascinates me", value: "How psychological behavior and crowd panic can completely break mathematical models in a matter of hours." }
      ]
    }
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-end px-6 md:px-12 pb-24 overflow-hidden pointer-events-none">
      <div className="relative z-10 w-full mt-32">
        
        {/* Small Editorial Label with elegant entrance */}
        <ParallaxElement depth="background" scrollFactor={-5}>
          <div className="mb-6 md:pl-24">
            <motion.span 
              className="font-serif text-3xl md:text-5xl italic tracking-wide text-sage font-light border-b border-hairline/60 pb-3 inline-block"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Hi,
            </motion.span>
          </div>
        </ParallaxElement>

        {/* Large Editorial Heading & Brief Two-Line Introduction */}
        <ParallaxElement depth="foreground" scrollFactor={4} className="flex flex-col items-start mb-24 md:pl-24">
          <motion.h1 
            className="font-serif text-4xl xs:text-5xl md:text-[5.5rem] lg:text-[7.5rem] font-light tracking-tight leading-[0.95] text-ink pb-4"
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)', clipPath: 'inset(100% 0 0 0)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            I'm Prathamesh Kale.
          </motion.h1>

          <motion.p 
            className="font-sans text-xs md:text-sm leading-relaxed text-dim/80 max-w-xl tracking-wide font-light border-l border-hairline/60 pl-6 mt-6 md:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            I'm a second-year BFM student from Mumbai who somehow ended up loving design more than boring PowerPoint slides. I enjoy turning random ideas into creative digital experiences. This portfolio is proof.
          </motion.p>
        </ParallaxElement>

        {/* CURIOSITY CABINET INTRO */}
        <div className="max-w-7xl mx-auto w-full mb-10 md:mb-12 mt-16 md:mt-24 md:pl-24">
          <div className="mb-6 md:mb-8 border-b border-hairline/40 pb-4">
            <span className="font-sans text-[15px] md:text-[17px] font-medium tracking-wide text-ink/85">
              Curiosity Cabinet
            </span>
          </div>
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8">
              <h2 className="font-serif text-3xl md:text-5xl lg:text-[4rem] leading-[1.1] tracking-tight font-light text-ink/90">
                Curiosity Cabinet
              </h2>
            </div>
            <div className="md:col-span-4 pt-2">
              <p className="font-serif text-sm md:text-base text-ink/70 leading-relaxed font-light italic">
                The projects show what I built. <br className="hidden md:block" />
                This shows what inspires me to build in the first place.
              </p>
            </div>
          </div>
        </div>

        {/* CURIOSITY INDEX ROWS */}
        <CuriosityCabinetSection indexRows={indexRows} />

      </div>
    </section>
  );
}
