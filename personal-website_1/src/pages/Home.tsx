import { Hero } from '@/components/sections/home/Hero';
import { TrustStrip } from '@/components/sections/home/TrustStrip';
import { Stats } from '@/components/sections/home/Stats';
import { FeaturedProjects } from '@/components/sections/home/FeaturedProjects';
import { CTASection } from '@/components/sections/home/CTASection';

export function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Stats />
      <FeaturedProjects />
      <CTASection />
    </>
  );
}
