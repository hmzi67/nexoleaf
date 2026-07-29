import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { WhyLearnWithUs } from "@/components/sections/WhyLearnWithUs";
import { scaleIn } from "@/lib/motion";
import { whyPartner } from "@/lib/data/why-partner";
import { devStats } from "@/lib/data/dev-stats";

export function WhyPartnerWithUs() {
  return (
    <WhyLearnWithUs
      eyebrow="Why Partner"
      title="Why Teams Build With Us"
      subtitle="What clients get when the people teaching applied AI are the ones writing your code."
      items={whyPartner}
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden
        className="dotted-line-v pointer-events-none absolute inset-y-16 left-6 -z-10 w-px opacity-60"
      />
      <div
        aria-hidden
        className="dotted-line-v pointer-events-none absolute inset-y-16 right-6 -z-10 w-px opacity-60"
      />

      <RevealGroup
        className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4"
        stagger={0.08}
      >
        {devStats.map(({ label, value, suffix }) => (
          <Reveal key={label} variants={scaleIn}>
            <GlassCard className="flex h-full flex-col items-center gap-2 p-6 text-center">
              <div className="text-2xl font-semibold text-foreground sm:text-3xl">
                <AnimatedCounter value={value} suffix={suffix} />
              </div>
              <div className="text-xs font-medium text-foreground-secondary sm:text-sm">
                {label}
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </RevealGroup>
    </WhyLearnWithUs>
  );
}
