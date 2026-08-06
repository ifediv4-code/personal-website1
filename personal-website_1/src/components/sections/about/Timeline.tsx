import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { timeline } from '@/data/timeline';
import { Reveal } from '@/components/ui/Reveal';

/**
 * The site's signature element: a glowing "signal trace" that draws
 * itself down the page as you scroll, connecting each year like a
 * continuous build log rather than a static list of dates.
 */
export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.4'],
  });
  const traceHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={ref} className="relative">
      {/* Base track */}
      <div className="absolute left-[15px] sm:left-1/2 top-0 bottom-0 w-px bg-black/[0.08] sm:-translate-x-1/2" />
      {/* Animated glowing trace that fills as you scroll */}
      <motion.div
        style={{ height: traceHeight }}
        className="absolute left-[15px] sm:left-1/2 top-0 w-px bg-signal-gradient shadow-glow-sm sm:-translate-x-1/2"
      />

      <div className="space-y-14">
        {timeline.map((entry, i) => {
          const isRight = i % 2 === 0;
          return (
            <Reveal key={entry.year} delay={i * 0.05}>
              <div
                className={`relative sm:grid sm:grid-cols-2 sm:gap-12 ${
                  isRight ? '' : 'sm:[&>div:first-child]:order-2'
                }`}
              >
                {/* Node marker */}
                <span className="absolute left-0 sm:left-1/2 top-1 h-[9px] w-[9px] -translate-x-[calc(50%-1px)] sm:-translate-x-1/2 rounded-full bg-signal shadow-glow-sm ring-4 ring-base" />

                <div className={`pl-10 sm:pl-0 ${isRight ? 'sm:text-right sm:pr-12' : 'sm:pl-12'}`}>
                  <span className="font-mono text-sm text-signal">{entry.year}</span>
                  <h3 className="mt-1 text-lg font-semibold text-ink font-display">{entry.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-md sm:ml-auto">
                    {entry.description}
                  </p>
                </div>
                <div />
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
