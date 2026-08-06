import { useMemo, useState } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { blogPosts } from '@/data/blog';
import { BlogCard } from '@/components/cards/BlogCard';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';
import type { BlogPost } from '@/types';

type Category = BlogPost['category'] | 'All';
const categories: Category[] = ['All', 'AI', 'Business', 'Productivity', 'Learning', 'Technology'];

export function Blog() {
  usePageMeta('Blog', 'Notes on AI, business, productivity, learning and technology.');
  const [category, setCategory] = useState<Category>('All');

  const filtered = useMemo(
    () => (category === 'All' ? blogPosts : blogPosts.filter((p) => p.category === category)),
    [category]
  );

  return (
    <section className="pt-40 pb-28 sm:pt-48">
      <div className="container-page">
        <Reveal>
          <span className="eyebrow">Writing</span>
          <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl font-semibold text-ink">Blog</h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted leading-relaxed">
            Notes from building in public — what's working, what isn't, and what I'm learning about AI, business
            and productivity along the way.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 border',
                  category === c
                    ? 'bg-signal-gradient text-ink border-transparent shadow-glow-sm'
                    : 'text-ink-muted border-black/[0.1] hover:text-ink hover:bg-black/[0.05]'
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post, i) => (
            <BlogCard key={post.id} post={post} delay={i * 0.06} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-ink-muted">No posts in this category yet — check back soon.</p>
        )}
      </div>
    </section>
  );
}
