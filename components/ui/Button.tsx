import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Button({
  children,
  variant = "primary",
  className,
  href,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200";
  const variants = {
    primary:
      "bg-brand-secondary text-background shadow-lg shadow-brand-primary/20 hover:bg-accent",
    secondary:
      "border border-foreground/25 bg-transparent text-foreground hover:border-foreground/50 hover:bg-surface-secondary",
    ghost: "text-foreground-secondary hover:text-foreground",
  };
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
