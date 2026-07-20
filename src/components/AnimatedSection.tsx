import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export function AnimatedSection({ children, className, id, delay = 0 }: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", filter: "blur(0px)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", filter: "blur(0px)" }}
    >
      {children}
    </motion.section>
  );
}
