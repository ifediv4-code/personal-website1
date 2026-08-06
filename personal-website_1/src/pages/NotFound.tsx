import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { GradientOrb } from '@/components/ui/GradientOrb';
import { Reveal } from '@/components/ui/Reveal';

export function NotFound() {
  usePageMeta('Page not found', 'The page you\u2019re looking for doesn\u2019t exist.');

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-32">
      <GradientOrb className="h-[380px] w-[380px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="container-page relative text-center">
        <Reveal className="flex flex-col items-center">
          <span className="font-display text-7xl sm:text-8xl font-semibold text-gradient">404</span>
          <h1 className="mt-4 text-2xl sm:text-3xl font-semibold text-ink">This page doesn't exist</h1>
          <p className="mt-3 max-w-sm text-ink-muted">
            The link might be broken, or the page may have moved. Let's get you back on track.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-signal-gradient px-6 py-3 text-sm font-medium text-ink shadow-glow-sm hover:shadow-glow hover:-translate-y-0.5 transition-all duration-300 ease-apple"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
