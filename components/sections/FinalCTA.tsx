import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { RevealGroup } from "@/components/ui/RevealGroup";

export function FinalCTA({
  eyebrow = "Get Started",
  title = "Start Your AI Journey Today",
  subtitle = "Join thousands of learners building real skills, real projects, and real careers in AI and technology.",
  primaryLabel = "Enroll Now",
  primaryHref = "/#programs",
  secondaryLabel,
  secondaryHref,
  photo = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  photo?: string;
}) {
  return (
    <section className="px-6 py-24">
      <RevealGroup
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-border px-8 py-24 text-center"
        variants={staggerContainer(0.1, 0.05)}
      >
        <img
          src={photo}
          alt=""
          aria-hidden
          className="photo-duotone absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="photo-duotone-overlay absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-background/70" />

        <Reveal variants={fadeUp} className="relative flex justify-center">
          <EyebrowBadge>{eyebrow}</EyebrowBadge>
        </Reveal>
        <Reveal variants={fadeUp} className="relative mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {title}
        </Reveal>
        <Reveal
          variants={fadeUp}
          className="relative mx-auto mt-4 max-w-xl text-lg text-foreground-secondary"
        >
          {subtitle}
        </Reveal>
        <Reveal variants={fadeUp} className="relative mt-8 flex flex-wrap justify-center gap-4">
          <Button href={primaryHref}>
            {primaryLabel}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          {secondaryLabel && secondaryHref ? (
            <Button href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </Button>
          ) : null}
        </Reveal>
      </RevealGroup>
    </section>
  );
}
