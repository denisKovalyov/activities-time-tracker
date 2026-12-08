import { Hero } from '@/ui/landing/hero';
import { Steps } from '@/ui/landing/steps';
import { WeekSection } from '@/ui/landing/week-section';
import { ClosingSection } from '@/ui/landing/closing-section';
import { LandingFooter } from '@/ui/landing/landing-footer';

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Steps />
        <WeekSection />
        <ClosingSection />
      </main>
      <LandingFooter />
    </>
  );
}
