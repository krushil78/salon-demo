import { LuxurySection } from '../../components/layout/LuxurySection';
import { GlassCard } from '../../components/cards/GlassCard';
import { AnimatedHeading } from '../../components/ui/AnimatedHeading';
import { SplitText } from '../../components/ui/SplitText';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { GlowRing } from '../../components/effects/GlowRing';

export function HomePage() {
  return (
    <main>
      <LuxurySection title="Atelier Experience" className="relative">
        <GlowRing className="max-w-4xl blur-2xl" />
        <GlassCard className="space-y-8">
          <AnimatedHeading as="h1" className="max-w-4xl">
            <SplitText text="Modern luxury salon experiences with cinematic craft." />
          </AnimatedHeading>
          <p className="max-w-2xl text-white/70">
            This starter includes architecture, animation providers, smooth scrolling,
            and reusable premium UI primitives ready for your salon booking journey.
          </p>
          <MagneticButton>Book Consultation</MagneticButton>
        </GlassCard>
      </LuxurySection>
    </main>
  );
}
