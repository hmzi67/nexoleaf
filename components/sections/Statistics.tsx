import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { scaleIn } from "@/lib/motion";
import { stats } from "@/lib/data/stats";

export function Statistics() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <RevealGroup
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          stagger={0.08}
        >
          {stats.map(({ label, value, suffix, icon: Icon }) => (
            <Reveal key={label} variants={scaleIn}>
              <GlassCard className="flex h-full flex-col items-center gap-3 p-6 text-center">
                <Icon className="size-6 text-brand-primary" strokeWidth={1.75} />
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
      </div>
    </section>
  );
}
