import { useCountUp } from '@/hooks/useCountUp';
import { Reveal } from '@/components/ui/Reveal';

const stats = [
  { end: 12, suffix: '+', label: 'Projects shipped' },
  { end: 3, suffix: '', label: 'Years building' },
  { end: 100, suffix: '%', label: 'Learning mindset' },
  { end: 24, suffix: '/7', label: 'Curiosity' },
];

function Stat({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { ref, value } = useCountUp(end);
  return (
    <div ref={ref} className="text-center sm:text-left">
      <div className="text-4xl sm:text-5xl font-display font-semibold text-ink">
        {value}
        <span className="text-signal">{suffix}</span>
      </div>
      <div className="mt-2 text-sm text-ink-muted">{label}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="border-y border-black/[0.06] bg-surface/40">
      <div className="container-page py-14">
        <Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
