"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { staggerContainer, viewportOnce } from "@/lib/motion";

export function RevealGroup({
  children,
  className,
  stagger = 0.1,
  delay = 0.05,
  variants,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  variants?: Variants;
}) {
  return (
    <motion.div
      className={className}
      variants={variants ?? staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}
