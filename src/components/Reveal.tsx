import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { useSectionActive } from '../lib/deck';

export const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  y?: number;
  amount?: number;
}

/** Fades and lifts its content in when its screen comes up (and resets when it leaves). */
export function Reveal({ children, className, style, delay = 0, y = 28 }: RevealProps) {
  const on = useSectionActive();
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.85, ease: EASE, delay: on ? 0.35 + delay : 0.9 }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
