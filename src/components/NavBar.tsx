import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'motion/react';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Worth Clicking', href: '#evidence' },
  { label: 'Skills', href: '#skills' },
  { label: "Let's Talk", href: '#contact' },
];

export function NavBar() {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // ── Capsule springs for fluid GPU-accelerated motion (350-450ms duration) ──
  const capsuleLeft = useMotionValue(0);
  const capsuleWidth = useMotionValue(0);
  const springLeft = useSpring(capsuleLeft, { stiffness: 280, damping: 30, mass: 0.8 });
  const springWidth = useSpring(capsuleWidth, { stiffness: 280, damping: 30, mass: 0.8 });

  // ── Scroll-aware glass opacity values ──
  const scrollY = useMotionValue(0);
  const glassBg = useTransform(
    scrollY,
    [0, 20, 80],
    ['rgba(3, 3, 3, 0.45)', 'rgba(3, 3, 3, 0.58)', 'rgba(3, 3, 3, 0.72)']
  );
  const glassBlur = useTransform(scrollY, [0, 20, 80], [18, 22, 28]);
  const glassBorder = useTransform(scrollY, [0, 40], ['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.12)']);
  const glassShadow = useTransform(
    scrollY,
    [0, 40],
    [
      '0 4px 24px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.1)',
      '0 8px 40px rgba(0,0,0,0.25), 0 2px 6px rgba(0,0,0,0.15)',
    ]
  );

  // ── Measure and update active item coordinates ──
  const updateCapsule = useCallback((index: number) => {
    requestAnimationFrame(() => {
      const el = itemRefs.current[index];
      const nav = navRef.current;
      if (!el || !nav) return;
      capsuleLeft.set(el.offsetLeft);
      capsuleWidth.set(el.offsetWidth);
    });
  }, [capsuleLeft, capsuleWidth]);

  useEffect(() => {
    if (activeIndex >= 0) {
      updateCapsule(activeIndex);
    }
  }, [activeIndex, updateCapsule]);

  // ── Recalculate capsule dynamically whenever window resizes or layout shifts ──
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const handleUpdate = () => {
      if (activeIndex >= 0) {
        updateCapsule(activeIndex);
      }
    };

    const observer = new ResizeObserver(() => {
      handleUpdate();
    });

    observer.observe(nav);
    itemRefs.current.forEach(el => {
      if (el) observer.observe(el);
    });

    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(handleUpdate);
    }

    window.addEventListener('resize', handleUpdate);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleUpdate);
    };
  }, [activeIndex, updateCapsule]);

  // ── Intersection Observer with 45%-55% viewport trigger zone ──
  useEffect(() => {
    const sectionIds = navItems.map(item => item.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id, index) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        {
          rootMargin: '-45% 0px -45% 0px',
          threshold: 0,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  // ── Scroll position listener ──
  useEffect(() => {
    const handleScroll = () => {
      scrollY.set(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  // ── Smooth scroll handler ──
  const handleClick = (e: React.MouseEvent, href: string, index: number) => {
    e.preventDefault();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(8);
    }
    setActiveIndex(index);
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* ═══ DESKTOP FLOATING GLASS NAV ═══ */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-[1000] hidden md:flex items-center justify-center will-change-transform animate-gpu"
        style={{
          width: 'auto',
        }}
      >
        <motion.div
          className="relative flex items-center justify-center px-4 py-2 lg:px-5"
          style={{
            borderRadius: '24px',
            backgroundColor: glassBg,
            backdropFilter: useTransform(glassBlur, v => `blur(${v}px) saturate(180%)`),
            WebkitBackdropFilter: useTransform(glassBlur, v => `blur(${v}px) saturate(180%)`),
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: glassBorder,
            boxShadow: glassShadow,
          }}
        >
          {/* Subtle inner highlight */}
          <div
            className="absolute inset-0 rounded-[23px] pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 40%)',
            }}
          />

          {/* Subtle noise texture */}
          <div
            className="absolute inset-0 rounded-[23px] pointer-events-none opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundSize: '128px 128px',
            }}
          />

          {/* Navigation Items container is the positioning context for the capsule */}
          <nav
            ref={navRef as React.RefObject<HTMLElement>}
            className="relative z-10 flex items-center gap-1 lg:gap-1.5"
          >
            {/* Active capsule indicator */}
            <AnimatePresence>
              {activeIndex >= 0 && (
                <motion.div
                  className="absolute top-1 bottom-1 pointer-events-none z-0"
                  style={{
                    x: springLeft,
                    width: springWidth,
                    left: 0,
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 2px 8px rgba(0,0,0,0.12)',
                    backdropFilter: 'blur(8px)',
                  }}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </AnimatePresence>

            {navItems.map((item, index) => (
              <a
                key={item.href}
                ref={el => { itemRefs.current[index] = el; }}
                href={item.href}
                onClick={(e) => handleClick(e, item.href, index)}
                className="relative z-10 no-underline cursor-pointer select-none transition-all duration-300 px-3.5 lg:px-4 py-2"
                style={{
                  color: activeIndex === index
                    ? 'rgba(255,255,255,0.95)'
                    : 'rgba(255,255,255,0.55)',
                  fontWeight: activeIndex === index ? 500 : 400,
                  fontSize: '13px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase' as const,
                  fontFamily: 'var(--font-sans)',
                  whiteSpace: 'nowrap' as const,
                }}
                onMouseEnter={(e) => {
                  if (activeIndex !== index) {
                    (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.8)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeIndex !== index) {
                    (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.55)';
                  }
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.div>
      </motion.header>

      {/* ═══ MOBILE FLOATING GLASS NAV ═══ */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-4 left-4 right-4 z-[1000] md:hidden animate-gpu"
      >
        <motion.div
          className="relative flex items-center justify-between w-full px-5 py-2"
          style={{
            borderRadius: '20px',
            backgroundColor: glassBg,
            backdropFilter: useTransform(glassBlur, v => `blur(${v}px) saturate(180%)`),
            WebkitBackdropFilter: useTransform(glassBlur, v => `blur(${v}px) saturate(180%)`),
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: glassBorder,
            boxShadow: glassShadow,
          }}
        >
          {/* Inner highlight */}
          <div
            className="absolute inset-0 rounded-[19px] pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 40%)',
            }}
          />

          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setActiveIndex(-1);
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="relative z-10 text-[16px] font-semibold tracking-[0.02em] text-white/80 transition-colors duration-300 no-underline cursor-pointer select-none flex items-center h-8 pl-1"
          >
            Prathamesh Kale
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-10 flex flex-col items-center justify-center w-11 h-11 gap-[5px] bg-transparent border-none cursor-pointer -mr-3"
            aria-label="Toggle menu"
          >
            <motion.span
              className="block w-5 h-[1.5px] bg-white/70 rounded-full origin-center"
              animate={mobileOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.span
              className="block w-5 h-[1.5px] bg-white/70 rounded-full"
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-5 h-[1.5px] bg-white/70 rounded-full origin-center"
              animate={mobileOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </button>
        </motion.div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 flex flex-col gap-1 px-3 py-3 relative overflow-hidden"
              style={{
                borderRadius: '18px',
                backgroundColor: 'rgba(3, 3, 3, 0.82)',
                backdropFilter: 'blur(24px) saturate(180%)',
                WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 12px 48px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.15)',
              }}
            >
              {/* Inner highlight */}
              <div
                className="absolute inset-0 rounded-[17px] pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 30%)',
                }}
              />

              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href, index)}
                  className="relative z-10 no-underline cursor-pointer select-none transition-all duration-300 px-4 py-3 rounded-xl"
                  style={{
                    color: activeIndex === index
                      ? 'rgba(255,255,255,0.95)'
                      : 'rgba(255,255,255,0.55)',
                    fontWeight: activeIndex === index ? 500 : 400,
                    fontSize: '14px',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-sans)',
                    background: activeIndex === index
                      ? 'rgba(255,255,255,0.06)'
                      : 'transparent',
                  }}
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
