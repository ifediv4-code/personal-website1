import { Reveal } from './Reveal';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

/** Consistent heading pattern used at the top of every major section. */
export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-ink">{title}</h2>
      {description && <p className="mt-4 text-ink-muted leading-relaxed">{description}</p>}
    </Reveal>
  );
}
