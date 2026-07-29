import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { ScrollTilt } from "@/components/ui/ScrollScene";
import { fadeUp, swing3D } from "@/lib/motion";
import { differentiators, problemPhoto, consultant } from "@/lib/data/consultancy";

export function AboutSection() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <Reveal variants={swing3D(-1)} className="relative order-2 lg:order-1">
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-primary/20 via-brand-secondary/15 to-accent/15 blur-2xl"
          />
          <ScrollTilt angle={8} depth={70}>
            <Tilt3D intensity={8} className="group">
              <img
                src={problemPhoto}
                alt="Research collaboration in progress"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[2rem] border border-border object-cover"
              />
            </Tilt3D>
          </ScrollTilt>
        </Reveal>

        <div className="order-1 lg:order-2">
          <span className="text-sm font-medium uppercase tracking-wide text-brand-primary">
            About the Consultant
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Academic Rigor, Applied to Real-World Outcomes
          </h2>
          <p className="mt-4 text-lg text-foreground-secondary">
            {consultant.summary}
          </p>

          <RevealGroup className="mt-8 flex flex-col gap-4" stagger={0.08}>
            {differentiators.map((point) => (
              <Reveal key={point} variants={fadeUp} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-primary" />
                <p className="text-sm text-foreground-secondary sm:text-base">{point}</p>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
