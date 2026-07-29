import { Quote, Star } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Avatar } from "@/components/ui/Avatar";
import { fadeUp } from "@/lib/motion";
import { testimonials } from "@/lib/data/testimonials";

export function SuccessStories() {
  return (
    <section id="testimonials" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Learners Worldwide"
          subtitle="Real outcomes from people who started exactly where you are now."
        />

        <RevealGroup className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3" stagger={0.06}>
          {testimonials.map((t) => (
            <Reveal key={t.name} variants={fadeUp} className="mb-6 break-inside-avoid">
              <GlassCard className="relative flex flex-col gap-4 p-6">
                <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-brand-primary/15 px-2 py-1 text-xs font-semibold text-brand-secondary">
                  <Star className="size-3 fill-brand-secondary text-brand-secondary" />
                  5.0
                </span>
                <Quote className="size-6 text-brand-primary/50" />
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                  <Avatar initials={t.initials} src={t.photo} alt={t.name} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-foreground-secondary">{t.outcome}</p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
