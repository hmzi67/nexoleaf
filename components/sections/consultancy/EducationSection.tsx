import { GraduationCap, BadgeCheck } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { Tilt3D, Depth } from "@/components/ui/Tilt3D";
import { ScrollTilt } from "@/components/ui/ScrollScene";
import { liftIn3D } from "@/lib/motion";
import { education, consultant } from "@/lib/data/consultancy";

export function EducationSection() {
  return (
    <section id="credentials" className="bg-surface-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Credentials"
          title="Education & Credentials"
          subtitle="Formal training and recognized standing behind every engagement."
        />

        <div className="mx-auto mt-10 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-primary">
            <BadgeCheck className="size-3.5" />
            {consultant.credential}
          </span>
        </div>

        <ScrollTilt angle={6} depth={80} className="mt-10">
        <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2" stagger={0.08}>
          {education.map((item) => (
            <Reveal key={item.degree} variants={liftIn3D}>
              <Tilt3D intensity={6} className="group h-full">
              <GlassCard className="flex h-full flex-col gap-4 p-8">
                <Depth z={28}>
                  <IconTile icon={GraduationCap} />
                </Depth>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{item.degree}</h3>
                  <p className="mt-1 text-sm text-foreground-secondary">{item.institution}</p>
                  <p className="mt-1 text-sm font-medium text-brand-primary">{item.year}</p>
                </div>
              </GlassCard>
              </Tilt3D>
            </Reveal>
          ))}
        </RevealGroup>
        </ScrollTilt>
      </div>
    </section>
  );
}
