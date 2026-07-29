import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { fadeIn } from "@/lib/motion";

const hoverScale = { scale: 1.06, transition: { duration: 0.2, ease: "easeOut" as const } };
import { trustedBy as defaultTrustedBy } from "@/lib/data/trusted-by";

export function TrustedBy({
  title = "Trusted by universities, employers & training partners",
  items = defaultTrustedBy,
}: {
  title?: string;
  items?: { name: string }[];
}) {
  return (
    <section className="border-y border-border bg-surface-secondary/40 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal variants={fadeIn} className="mb-8 text-center text-sm font-medium uppercase tracking-wide text-foreground-secondary">
          {title}
        </Reveal>
        <RevealGroup className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6" stagger={0.06}>
          {items.map((org) => (
            <Reveal
              key={org.name}
              variants={fadeIn}
              whileHover={hoverScale}
              className="text-lg font-semibold tracking-tight text-foreground-secondary/70"
            >
              {org.name}
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
