"use client";

import { motion, type Variants, type TargetAndTransition } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function Reveal({
  children,
  variants = fadeUp,
  className,
  as = "div",
  whileHover,
}: {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  as?: "div" | "span" | "li";
  whileHover?: TargetAndTransition;
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      whileHover={whileHover}
    >
      {children}
    </MotionTag>
  );
}
