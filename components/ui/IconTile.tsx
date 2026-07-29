import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export function IconTile({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/15 to-brand-secondary/15 text-brand-primary",
        className,
      )}
    >
      <Icon className="size-6" strokeWidth={1.75} />
    </div>
  );
}
