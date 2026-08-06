import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  tone?: 'neutral' | 'success' | 'progress';
  className?: string;
}

const tones: Record<NonNullable<BadgeProps['tone']>, string> = {
  neutral: 'bg-black/[0.06] text-ink-muted border-black/[0.1]',
  success: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  progress: 'bg-signal/10 text-signal-light border-signal/20',
};

/** Small pill used for project status, blog categories, and skill tags. */
export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium font-mono tracking-wide',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
