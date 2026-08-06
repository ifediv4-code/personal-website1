import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { featuredProjects } from '@/data/projects';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function FeaturedProjects() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title="A few things I've built recently"
            description="From automation tools to full products — each one taught me something I couldn't have learned by reading about it."
          />
          <Reveal delay={0.1}>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-signal transition-colors shrink-0"
            >
              View all projects
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
