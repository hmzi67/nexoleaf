import { GridCard } from "@/components/ui/grid-card";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollTilt } from "@/components/ui/ScrollScene";
import { liftIn3D } from "@/lib/motion";
import { learningPath } from "@/lib/data/learning-path";

export function LearningPath() {
  return (
    <section id="learning-path" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Roadmap"
          title="Your Learning Path"
          subtitle="A clear, guided journey from your first lesson to your first job."
        />

        <ScrollTilt angle={6} depth={80} className="relative mt-16">
          <div
            aria-hidden
            className="absolute inset-x-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
          />

          <RevealGroup
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.08}
          >
            {learningPath.map((step, index) => (
              <Reveal key={step.title} variants={liftIn3D}>
                <GridCard seed={step.title} className="h-full p-6">
                  <div className="relative flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-surface-secondary/80 text-brand-secondary">
                      <step.icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-foreground-secondary/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative mt-5">
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                      {step.description}
                    </p>
                  </div>
                </GridCard>
              </Reveal>
            ))}
          </RevealGroup>
        </ScrollTilt>
      </div>
    </section>
  );
}
