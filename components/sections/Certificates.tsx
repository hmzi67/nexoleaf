import { BadgeCheck, ShieldCheck, Share2 } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, fadeIn } from "@/lib/motion";

const benefits = [
  { title: "Verifiable", description: "Every certificate includes a unique ID you can verify online.", icon: ShieldCheck },
  { title: "Industry Recognized", description: "Built with input from hiring partners across tech.", icon: BadgeCheck },
  { title: "Shareable", description: "Add straight to LinkedIn and your resume in one click.", icon: Share2 },
];

export function Certificates() {
  return (
    <section id="certificates" className="py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <Reveal variants={fadeIn} className="order-2 lg:order-1">
          <GlassCard hover={false} className="relative mx-auto max-w-md p-8">
            <div
              aria-hidden
              className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-primary/25 via-brand-secondary/15 to-accent/15 blur-2xl"
            />
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <BadgeCheck className="size-5 text-brand-primary" />
                Nexoleaf
              </span>
              <span className="text-xs text-foreground-secondary">No. NX-240816</span>
            </div>
            <div className="py-8 text-center">
              <p className="text-xs uppercase tracking-widest text-foreground-secondary">
                Certificate of Completion
              </p>
              <p className="mt-4 text-xl font-semibold text-gradient">
                Generative AI Mastery
              </p>
              <p className="mt-2 text-sm text-foreground-secondary">
                Awarded for successfully completing the program
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-foreground-secondary">
              <span>Issued Aug 2026</span>
              <span>nexoleaf.io/verify</span>
            </div>
          </GlassCard>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Certificates"
            title="Certificates That Open Doors"
            align="left"
            subtitle="Earn a premium, verifiable certificate recognized by employers and hiring partners."
          />

          <RevealGroup className="mt-10 flex flex-col gap-5" stagger={0.08}>
            {benefits.map((benefit) => (
              <Reveal key={benefit.title} variants={fadeUp} className="flex items-start gap-4">
                <benefit.icon className="mt-1 size-5 shrink-0 text-brand-primary" />
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{benefit.title}</h3>
                  <p className="mt-1 text-sm text-foreground-secondary">{benefit.description}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
