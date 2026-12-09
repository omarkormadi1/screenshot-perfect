import { motion } from 'framer-motion';
import { useCinematicReducedMotion } from '@/hooks/use-cinematic-reduced-motion';
import type { ReactNode } from 'react';

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useCinematicReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 35, clipPath: 'inset(0 0 25% 0)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
