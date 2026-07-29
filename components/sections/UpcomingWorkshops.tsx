import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { fadeUp } from "@/lib/motion";
import { workshops } from "@/lib/data/workshops";

export function UpcomingWorkshops() {
  return (
    <section id="workshops" className="bg-surface-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Workshops"
          title="Upcoming Workshops"
          subtitle="Short, focused sessions to build practical skills — live and hands-on."
        />

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {workshops.map((workshop) => (
            <Reveal key={workshop.title} variants={fadeUp}>
              <GlassCard className="relative flex h-full flex-col gap-4 overflow-hidden p-6">
                <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand-primary to-brand-secondary" />
                <Badge>{workshop.category}</Badge>
                <h3 className="text-lg font-semibold text-foreground">{workshop.title}</h3>
                <div className="flex flex-col gap-2 text-sm text-foreground-secondary">
                  <span className="flex items-center gap-2">
                    <Calendar className="size-4" /> {workshop.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="size-4" /> {workshop.time}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="size-4" /> {workshop.format}
                  </span>
                  <span className="flex items-center gap-2">
                    <Users className="size-4" /> {workshop.seatsLeft} seats left
                  </span>
                </div>
                <a
                  href="#"
                  className="mt-auto rounded-full border border-border px-4 py-2 text-center text-sm font-semibold text-foreground transition-colors hover:bg-surface-secondary"
                >
                  Register
                </a>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
