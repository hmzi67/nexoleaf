import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { ScrollTilt } from "@/components/ui/ScrollScene";
import { liftIn3D } from "@/lib/motion";
import { insights } from "@/lib/data/consultancy";

export function InsightsPreview() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Insights"
          title="Research & Technical Insights"
          subtitle="Notes on AI, data, and computational intelligence from Dr. Majeed's research and advisory work."
        />

        <ScrollTilt angle={7} depth={90} className="mt-12">
        <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-3" stagger={0.06}>
          {insights.map((post) => (
            <Reveal key={post.title} variants={liftIn3D}>
              <a href="#" className="block h-full">
                <Tilt3D intensity={7} className="group h-full">
                <GlassCard className="flex h-full flex-col gap-4 overflow-hidden p-0">
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 px-6 pb-6">
                    <span className="w-fit rounded-full bg-surface-secondary px-2.5 py-1 text-xs font-medium text-brand-primary">
                      {post.category}
                    </span>
                    <h3 className="text-base font-semibold text-foreground">{post.title}</h3>
                    <p className="mt-auto text-xs text-foreground-secondary">{post.date}</p>
                  </div>
                </GlassCard>
                </Tilt3D>
              </a>
            </Reveal>
          ))}
        </RevealGroup>
        </ScrollTilt>
      </div>
    </section>
  );
}
