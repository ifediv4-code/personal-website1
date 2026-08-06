import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { PlaceholderArt } from '@/components/ui/PlaceholderArt';
import { Reveal } from '@/components/ui/Reveal';

interface ProjectCardProps {
  project: Project;
  delay?: number;
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  return (
    <Reveal delay={delay}>
      <GlassCard className="h-full flex flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {/* Swap for a real screenshot later: <img src="..." loading="lazy" alt="..." /> */}
          <PlaceholderArt
            accent={project.accent}
            label={project.title}
            className="h-full w-full"
          />
          <div className="absolute top-3 right-3">
            <Badge tone={project.status === 'Completed' ? 'success' : 'progress'}>
              {project.status}
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold text-ink font-display">{project.title}</h3>
          <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-black/[0.05] border border-black/[0.08] px-2.5 py-1 text-[11px] font-mono text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 pt-4 border-t border-black/[0.06]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-signal transition-colors"
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
              >
                <Github size={15} />
                GitHub
              </a>
            )}
          </div>
        </div>
      </GlassCard>
    </Reveal>
  );
}
