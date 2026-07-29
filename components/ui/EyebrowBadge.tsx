import { Leaf } from "lucide-react";
import { cn } from "@/lib/cn";

export function EyebrowBadge({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-surface-secondary px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-secondary",
        className,
      )}
    >
      <Leaf className="size-3" />
      {children}
      <span className="size-1 rounded-full bg-brand-secondary" />
    </span>
  );
}
