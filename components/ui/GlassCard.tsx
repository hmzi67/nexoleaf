"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { hoverLift } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function GlassCard({
  className,
  hover = true,
  children,
  ...props
}: HTMLMotionProps<"div"> & { hover?: boolean }) {
  return (
    <motion.div
      className={cn(
        "rounded-2xl border border-border bg-surface/70 backdrop-blur-xl shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset]",
        className,
      )}
      whileHover={hover ? hoverLift : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
