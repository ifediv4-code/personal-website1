import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GradientOrb } from '@/components/ui/GradientOrb';
import { Reveal } from '@/components/ui/Reveal';

export function CTASection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-xl3 glass-strong px-8 py-16 sm:px-16 sm:py-20 text-center">
            <GradientOrb className="h-[300px] w-[300px] -top-24 left-1/2 -translate-x-1/2" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink max-w-xl mx-auto">
                Have a project in mind? Let's build it.
              </h2>
              <p className="mt-4 text-ink-muted max-w-md mx-auto leading-relaxed">
                Whether it's a landing page, a full product, or an idea that needs a second opinion — I'd like to
                hear about it.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-signal-gradient px-7 py-3.5 text-base font-medium text-ink shadow-glow-sm transition-all duration-300 ease-apple hover:shadow-glow hover:-translate-y-0.5"
              >
                Start a conversation
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
