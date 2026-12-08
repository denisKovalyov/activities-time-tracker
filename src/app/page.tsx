import { Hero } from '@/ui/landing/hero';
import { Steps } from '@/ui/landing/steps';
import { StatsSection } from '@/ui/landing/stats-section';
import { CTASection } from '@/ui/landing/cta-section';
import { LandingFooter } from '@/ui/landing/landing-footer';

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Steps />
        <StatsSection />
        <CTASection />
      </main>
      <LandingFooter />
    </>
  );
}
