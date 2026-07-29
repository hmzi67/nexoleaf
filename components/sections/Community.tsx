import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { fadeUp } from "@/lib/motion";
import { communityChannels } from "@/lib/data/community";

export function Community() {
  return (
    <section id="community" className="bg-surface-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Community"
          title="Learn Together, Grow Together"
          subtitle="Join a global network of learners, mentors, and alumni."
        />

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {communityChannels.map((channel) => (
            <Reveal key={channel.platform} variants={fadeUp}>
              <GlassCard className="flex h-full flex-col gap-3 p-6">
                <a href={channel.href} className="flex h-full flex-col gap-3">
                  <IconTile icon={channel.icon} />
                  <h3 className="font-semibold text-foreground">{channel.platform}</h3>
                  <p className="text-sm text-foreground-secondary">{channel.description}</p>
                </a>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
