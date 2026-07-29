import { cn } from "@/lib/cn";

export function Avatar({
  initials,
  src,
  alt,
  className,
  size = "md",
}: {
  initials: string;
  src?: string;
  alt?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "size-9 text-xs",
    md: "size-12 text-sm",
    lg: "size-16 text-lg",
  };

  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? ""}
        loading="lazy"
        className={cn(
          "shrink-0 rounded-full object-cover ring-2 ring-surface",
          sizes[size],
          className,
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary font-semibold text-white shrink-0",
        sizes[size],
        className,
      )}
    >
      {initials}
    </div>
  );
}
