import { usePageMeta } from '@/hooks/usePageMeta';
import { services } from '@/data/services';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { Reveal } from '@/components/ui/Reveal';
import { GradientOrb } from '@/components/ui/GradientOrb';
import { CTASection } from '@/components/sections/home/CTASection';

export function Services() {
  usePageMeta('Services', 'How I can help — landing pages, websites, AI automation, and more.');

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48">
        <GradientOrb className="h-[380px] w-[380px] -top-32 left-0 opacity-[0.1]" />
        <div className="container-page relative">
          <Reveal>
            <span className="eyebrow">How I can help</span>
            <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl font-semibold text-ink">Services</h1>
            <p className="mt-5 max-w-xl text-lg text-ink-muted leading-relaxed">
              A short list of the work I take on most often. If what you need doesn't fit neatly into one of these,
              reach out anyway — most real projects are a mix of a few.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="container-page">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} delay={i * 0.06} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
