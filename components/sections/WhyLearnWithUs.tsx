import type { ReactNode } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { fadeUp } from "@/lib/motion";
import { whyUs, type WhyUsItem } from "@/lib/data/why-us";

export function WhyLearnWithUs({
  id,
  eyebrow = "Why Us",
  title = "Why Learn With Us",
  subtitle = "Everything you need to go from learning to launching your career.",
  items = whyUs,
  className = "bg-surface-secondary/40",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items?: WhyUsItem[];
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={cn("py-24", className)}>
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <RevealGroup
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.05}
        >
          {items.map((item) => (
            <Reveal key={item.title} variants={fadeUp}>
              <GlassCard className="flex h-full items-start gap-4 p-6">
                <IconTile icon={item.icon} />
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-foreground-secondary">{item.description}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>

        {children}
      </div>
    </section>
  );
}
