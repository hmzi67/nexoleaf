import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Avatar } from "@/components/ui/Avatar";
import { fadeUp } from "@/lib/motion";
import { trainers } from "@/lib/data/trainers";

export function MeetOurTrainers() {
  return (
    <section id="trainers" className="bg-surface-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Trainers"
          title="Meet Our Trainers"
          subtitle="Learn directly from practitioners with deep, current industry experience."
        />

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {trainers.map((trainer) => (
            <Reveal key={trainer.name} variants={fadeUp}>
              <GlassCard className="group flex h-full flex-col items-center gap-1 overflow-hidden p-0 text-center">
                <div className="relative w-full overflow-hidden">
                  <div className="aspect-[4/5] w-full">
                    <img
                      src={trainer.photo}
                      alt={trainer.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
                  <Avatar
                    initials={trainer.initials}
                    src={trainer.photo}
                    alt={trainer.name}
                    size="sm"
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 ring-4 ring-surface"
                  />
                </div>
                <div className="flex flex-col items-center gap-1 px-6 pb-6 pt-8">
                  <h3 className="text-base font-semibold text-foreground">{trainer.name}</h3>
                  <p className="text-sm text-brand-primary">{trainer.title}</p>
                  <p className="text-xs text-foreground-secondary">{trainer.expertise}</p>
                  <p className="text-xs text-foreground-secondary">{trainer.experience} experience</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
