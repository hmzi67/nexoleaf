import { ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { Tilt3D, Depth } from "@/components/ui/Tilt3D";
import { ScrollTilt } from "@/components/ui/ScrollScene";
import { liftIn3D } from "@/lib/motion";
import { consultancyServices, consultant } from "@/lib/data/consultancy";

export function ServicesGrid() {
  return (
    <section id="services" className="bg-surface-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Areas of Expertise"
          title="Advisory Grounded in Research"
          subtitle="Focused engagements across the technical disciplines Dr. Majeed has spent nearly two decades researching and applying."
        />

        <ScrollTilt angle={6} depth={90} className="mt-12">
        <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2" stagger={0.06}>
          {consultancyServices.map((service, i) => {
            const isLast = i === consultancyServices.length - 1;
            return (
              <Reveal
                key={service.title}
                variants={liftIn3D}
                className={`relative ${isLast ? "sm:col-span-2" : ""}`}
              >
                <div
                  aria-hidden
                  className="absolute -right-4 -top-4 -z-10 size-24 rounded-full bg-brand-secondary/25 blur-2xl"
                />
                <div
                  aria-hidden
                  className="absolute -bottom-4 -left-4 -z-10 size-20 rounded-full bg-accent/20 blur-2xl"
                />
                <Tilt3D intensity={6} className="group h-full">
                <GlassCard
                  className={`grid h-full gap-6 overflow-hidden p-0 ${
                    isLast ? "sm:grid-cols-2 sm:items-center" : ""
                  }`}
                >
                  <div className="flex flex-col gap-4 p-8">
                    <Depth z={30}>
                      <IconTile icon={service.icon} />
                    </Depth>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-brand-primary">
                        {service.eyebrow}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold text-foreground">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-foreground-secondary">
                        {service.description}
                      </p>
                    </div>
                    <a
                      href={consultant.emailHref}
                      className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-primary transition-opacity hover:opacity-75"
                    >
                      Discuss This Area
                      <ArrowRight className="size-4" />
                    </a>
                  </div>
                  <div className="relative h-full min-h-[220px] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                    />
                  </div>
                </GlassCard>
                </Tilt3D>
              </Reveal>
            );
          })}
        </RevealGroup>
        </ScrollTilt>
      </div>
    </section>
  );
}
