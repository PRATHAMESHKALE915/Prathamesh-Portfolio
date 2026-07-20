import { useEffect, useRef, ReactNode, createContext, useContext } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react';

interface ParallaxContextProps {
  mouseXSpring: any;
  mouseYSpring: any;
  scrollSpring: any;
}

const ParallaxContext = createContext<ParallaxContextProps | null>(null);

export function useParallax() {
  const context = useContext(ParallaxContext);
  if (!context) {
    throw new Error('useParallax must be used within a ParallaxProvider');
  }
  return context;
}

interface ParallaxProviderProps {
  children: ReactNode;
}

export function ParallaxProvider({ children }: ParallaxProviderProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const { scrollYProgress } = useScroll();

  // Premium, highly damped and weighted spring physics for a luxurious, inertial lag effect
  const springConfig = { stiffness: 35, damping: 20, mass: 0.8 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);
  
  // Highly fluid scroll spring that bridges background drift and foreground motion
  const scrollSpring = useSpring(scrollYProgress, { stiffness: 60, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize coordinate system: -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <ParallaxContext.Provider value={{ mouseXSpring, mouseYSpring, scrollSpring }}>
      {children}
    </ParallaxContext.Provider>
  );
}

interface ParallaxElementProps {
  children: ReactNode;
  className?: string;
  depth?: 'foreground' | 'midground' | 'background';
  scrollFactor?: number; // How much the element translates on scroll (-100 to 100 px range)
  id?: string;
}

export function ParallaxElement({ 
  children, 
  className = '', 
  depth = 'foreground', 
  scrollFactor = 0,
  id
}: ParallaxElementProps) {
  const { mouseXSpring, mouseYSpring, scrollSpring } = useParallax();

  // Determine mouse translation range based on request depth guidelines:
  // Foreground: 10px, Midground: 6px, Background: 2px
  let maxMouseTranslate = 10;
  if (depth === 'midground') maxMouseTranslate = 6;
  if (depth === 'background') maxMouseTranslate = 2;

  // Map normalized spring values (-1 to 1) to physical pixel offsets (spring physics is automatically inherited)
  const x = useTransform(mouseXSpring, [-1, 1], [-maxMouseTranslate, maxMouseTranslate]);
  const yMouse = useTransform(mouseYSpring, [-1, 1], [-maxMouseTranslate, maxMouseTranslate]);

  // Handle scroll-linked vertical translation for elegant, unified parallax depth
  const yScroll = useTransform(scrollSpring, [0, 1], [0, scrollFactor]);

  // Combine both springs into a single translation vector to avoid CSS conflicts
  const yCombined = useTransform(
    [yMouse, yScroll],
    ([latestMouseY, latestScrollY]) => (latestMouseY as number) + (latestScrollY as number)
  );

  return (
    <motion.div
      id={id}
      className={className}
      style={{
        x,
        y: yCombined,
      }}
    >
      {children}
    </motion.div>
  );
}
