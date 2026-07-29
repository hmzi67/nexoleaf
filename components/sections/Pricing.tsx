import { Check, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { pricingTiers } from "@/lib/data/pricing";

export function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pricing Plan"
          title="Built for Every Stage of Learning"
          subtitle="Transparent pricing, from self-paced learning to full mentorship support."
        />

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3" stagger={0.08}>
          {pricingTiers.map((tier) => (
            <Reveal key={tier.name} variants={fadeUp}>
              <GlassCard
                hover={false}
                className={cn(
                  "flex h-full flex-col gap-6 p-8",
                  tier.featured && "border-brand-secondary/60 bg-brand-primary/[0.06]",
                )}
              >
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
                  <p className="mt-2 text-sm text-foreground-secondary">{tier.description}</p>
                </div>

                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                  <span className="mb-1 text-sm text-foreground-secondary">{tier.suffix}</span>
                </div>

                <ul className="flex flex-1 flex-col gap-3">
                  {tier.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground-secondary">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Button
                  href="/#programs"
                  variant={tier.featured ? "primary" : "secondary"}
                  className="w-full"
                >
                  Get Started
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
