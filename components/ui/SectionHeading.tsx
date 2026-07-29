import { Reveal } from "@/components/ui/Reveal";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4 max-w-2xl",
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left",
      )}
    >
      {eyebrow ? <EyebrowBadge>{eyebrow}</EyebrowBadge> : null}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-lg text-foreground-secondary">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
