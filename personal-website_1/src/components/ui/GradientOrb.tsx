import { cn } from '@/lib/utils';

interface GradientOrbProps {
  className?: string;
}

/**
 * Large soft blurred blob used to add ambient depth behind hero/CTA
 * sections. Purely decorative, so it's marked aria-hidden.
 */
export function GradientOrb({ className }: GradientOrbProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute rounded-full bg-signal-gradient opacity-[0.22] blur-[110px]',
        className
      )}
    />
  );
}
