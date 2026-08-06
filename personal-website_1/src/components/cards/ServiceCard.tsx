import {
  LayoutTemplate,
  Globe,
  Bot,
  Lightbulb,
  PenTool,
  AppWindow,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Service } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';

// Explicit map (instead of `import * as Icons`) so unused icons get
// tree-shaken out of the production bundle.
const iconMap: Record<string, LucideIcon> = {
  LayoutTemplate,
  Globe,
  Bot,
  Lightbulb,
  PenTool,
  AppWindow,
};

interface ServiceCardProps {
  service: Service;
  delay?: number;
}

export function ServiceCard({ service, delay = 0 }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Sparkles;

  return (
    <Reveal delay={delay}>
      <GlassCard className="h-full p-7 flex flex-col">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-signal-gradient shadow-glow-sm">
          <Icon size={22} className="text-ink" strokeWidth={1.75} />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-ink font-display">{service.title}</h3>
        <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">{service.description}</p>
        <p className="mt-4 text-xs font-mono text-ink-faint">{service.startingPoint}</p>
        <Link
          to="/contact"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-signal hover:text-signal-light transition-colors"
        >
          Ask about this
          <ArrowRight size={15} />
        </Link>
      </GlassCard>
    </Reveal>
  );
}
