import { useMemo, useState } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';
import type { ProjectStatus } from '@/types';

const filters: Array<{ label: string; value: ProjectStatus | 'All' }> = [
  { label: 'All', value: 'All' },
  { label: 'Completed', value: 'Completed' },
  { label: 'In Progress', value: 'In Progress' },
];

export function Projects() {
  usePageMeta('Projects', 'A selection of products, tools and experiments I\u2019ve built.');
  const [filter, setFilter] = useState<ProjectStatus | 'All'>('All');

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.status === filter)),
    [filter]
  );

  return (
    <section className="pt-40 pb-28 sm:pt-48">
      <div className="container-page">
        <Reveal>
          <span className="eyebrow">Portfolio</span>
          <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl font-semibold text-ink">Projects</h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted leading-relaxed">
            Everything here started as a genuine problem I wanted solved — for myself, a client, or just out of
            curiosity. Replace these with your own work any time.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by status">
            {filters.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 border',
                  filter === f.value
                    ? 'bg-signal-gradient text-ink border-transparent shadow-glow-sm'
                    : 'text-ink-muted border-black/[0.1] hover:text-ink hover:bg-black/[0.05]'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 0.06} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-ink-muted">No projects match this filter yet.</p>
        )}
      </div>
    </section>
  );
}
