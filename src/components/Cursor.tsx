import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isTouch]);

  if (isTouch) return null;

  return (

    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[10001] mix-blend-difference flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div 
          className="w-full h-full bg-cream rounded-full"
          animate={{
            scaleX: isHovering ? 1.8 : 0.25,
            scaleY: isHovering ? 1.2 : 0.25,
            rotate: isHovering ? 45 : 0,
            opacity: isHovering ? 0.5 : 1,
            borderRadius: isHovering ? "40% 60% 70% 30% / 40% 50% 60% 50%" : "50%",
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 w-32 h-32 rounded-full pointer-events-none z-[10000] bg-sage/30 blur-[25px]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-3rem",
          translateY: "-3rem",
        }}
        animate={{
          scaleX: isHovering ? 1.6 : 1,
          scaleY: isHovering ? 1.2 : 1,
          rotate: isHovering ? -15 : 0,
          opacity: isHovering ? 0.4 : 0.2,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
      {/* Liquid specular reflection that follows cursor on hover */}
      <motion.div
        className="fixed top-0 left-0 w-48 h-48 rounded-full pointer-events-none z-[9999] bg-white/20 mix-blend-overlay blur-[30px]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-5rem",
          translateY: "-5rem",
        }}
        animate={{
          scale: isHovering ? 1 : 0.5,
          opacity: isHovering ? 0.6 : 0,
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </>
  );
}
