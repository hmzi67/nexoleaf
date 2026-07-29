import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { ScrollParallax } from "@/components/ui/ScrollScene";
import { fadeUp, scaleIn, hoverLift } from "@/lib/motion";
import { consultancyStats, consultant } from "@/lib/data/consultancy";

export function StatsBanner() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <Reveal variants={fadeUp} className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Research-Driven.{" "}
            <span className="text-gradient">Industry-Tested.</span>
          </Reveal>
          <Reveal variants={fadeUp} className="mt-4 max-w-md text-lg text-foreground-secondary">
            From doctoral supervision to applied industry advisory, Dr.
            Majeed&apos;s work is held to the same standard in the lab and in
            production.
          </Reveal>
          <Reveal variants={fadeUp}>
            <a
              href={consultant.emailHref}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-secondary transition-opacity hover:opacity-75"
            >
              Let&apos;s Talk
              <ArrowRight className="size-4" />
            </a>
          </Reveal>
        </div>

        <ScrollParallax speed={36}>
        <RevealGroup className="grid grid-cols-2 gap-4 sm:gap-6" stagger={0.08}>
          {consultancyStats.map((stat) => (
            <Reveal key={stat.label} variants={scaleIn} whileHover={hoverLift}>
              <div className="rounded-2xl border border-border bg-surface-secondary p-6 text-center sm:p-8">
                <div className="text-3xl font-bold text-foreground sm:text-4xl">
                  {stat.value}
                </div>
                <p className="mt-2 text-xs font-medium text-foreground-secondary sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
        </ScrollParallax>
      </div>
    </section>
  );
}
