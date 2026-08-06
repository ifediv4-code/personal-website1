import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { PlaceholderArt } from '@/components/ui/PlaceholderArt';
import { Reveal } from '@/components/ui/Reveal';
import { formatDate } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPost;
  delay?: number;
}

export function BlogCard({ post, delay = 0 }: BlogCardProps) {
  return (
    <Reveal delay={delay}>
      {/* Wired to /blog/[id] for when individual post pages are added later. */}
      <a href={`#${post.id}`} className="group block h-full">
        <GlassCard className="h-full flex flex-col">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <PlaceholderArt accent={post.accent} label={post.title} className="h-full w-full" />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center gap-3">
              <Badge tone="progress">{post.category}</Badge>
              <span className="text-xs font-mono text-ink-faint">{post.readTime}</span>
            </div>
            <h3 className="mt-3.5 text-lg font-semibold text-ink font-display group-hover:text-signal-light transition-colors">
              {post.title}
            </h3>
            <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">{post.excerpt}</p>
            <div className="mt-5 flex items-center justify-between pt-4 border-t border-black/[0.06]">
              <time dateTime={post.date} className="text-xs font-mono text-ink-faint">
                {formatDate(post.date)}
              </time>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-ink-muted group-hover:text-ink transition-colors">
                Read
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </GlassCard>
      </a>
    </Reveal>
  );
}
