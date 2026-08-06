import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

/** The base card surface reused for projects, services and blog posts. */
export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'glass rounded-xl2 shadow-card overflow-hidden',
        hover && 'transition-transform duration-500 ease-apple hover:-translate-y-1.5 hover:border-black/[0.16]',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
