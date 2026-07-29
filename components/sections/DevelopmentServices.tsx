import { ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { fadeUp } from "@/lib/motion";
import {
  developmentServices,
  developmentContactHref,
} from "@/lib/data/development-services";

export function DevelopmentServices() {
  return (
    <section id="development" className="relative isolate overflow-hidden bg-surface-secondary/40 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Development Practice"
          title="We Teach Applied AI — And We Build It"
          subtitle="The same engineers who run our cohorts ship production systems for clients. Here's what we build."
        />

        <RevealGroup
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6"
          stagger={0.06}
        >
          {developmentServices.map((service, i) => (
            <Reveal
              key={service.title}
              variants={fadeUp}
              className={
                i < 3
                  ? "lg:col-span-2"
                  : i === developmentServices.length - 1
                    ? "sm:col-span-2 lg:col-span-3"
                    : "lg:col-span-3"
              }
            >
              <GlassCard className="flex h-full flex-col gap-4 p-7">
                <IconTile icon={service.icon} />

                <div>
                  <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-secondary">
                    {service.tagline}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                    {service.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>
                      <Badge>{bullet}</Badge>
                    </li>
                  ))}
                </ul>

                <a
                  href={service.href}
                  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-2 text-sm font-semibold text-brand-primary transition-opacity hover:opacity-75"
                >
                  Learn more
                  <ArrowRight className="size-4" />
                </a>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal variants={fadeUp} className="mt-12 flex justify-center">
          <Button href={developmentContactHref}>
            Start a Project
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
