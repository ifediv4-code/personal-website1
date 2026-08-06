import { MessageCircle, ShieldCheck, Timer } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

const points = [
  {
    icon: MessageCircle,
    title: 'Clear communication',
    description: 'You always know what stage a project is at — no chasing for updates.',
  },
  {
    icon: Timer,
    title: 'Realistic timelines',
    description: 'I quote dates I can actually hit, and flag risk early if something shifts.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent scope',
    description: 'What\u2019s included is written down before we start — no surprise add-ons.',
  },
];

export function TrustStrip() {
  return (
    <section className="py-16 sm:py-20 border-y border-black/[0.06]">
      <div className="container-page">
        <div className="grid sm:grid-cols-3 gap-8 sm:gap-6">
          {points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.08}>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full glass text-signal">
                  <point.icon size={19} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-medium text-ink">{point.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">{point.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
