"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

const spring = { stiffness: 220, damping: 22, mass: 0.6 };

/**
 * Pointer-tracked 3D tilt. Children rendered inside are flattened onto the
 * card face; use `<Depth>` to push an element toward the viewer so it
 * parallaxes against the card as it rotates.
 */
export function Tilt3D({
  children,
  className,
  intensity = 10,
  glare = true,
  perspective = 1200,
}: {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees at the card's edges. */
  intensity?: number;
  glare?: boolean;
  perspective?: number;
}) {
  const reduceMotion = useReducedMotion();

  // Normalised pointer position within the card, -0.5 → 0.5 on both axes.
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [intensity, -intensity]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-intensity, intensity]), spring);

  const glareX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(py, [-0.5, 0.5], ["0%", "100%"]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.22), transparent 55%)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function reset() {
    px.set(0);
    py.set(0);
  }

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      style={{ perspective }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className={cn("[transform-style:preserve-3d]", className)}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [transform:translateZ(1px)] group-hover:opacity-100"
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Lifts its children off the card face by `z` pixels so they parallax against
 * the surrounding surface while a `<Tilt3D>` ancestor rotates.
 */
export function Depth({
  children,
  z = 40,
  className,
}: {
  children: ReactNode;
  z?: number;
  className?: string;
}) {
  return (
    <div
      style={{ transform: `translateZ(${z}px)`, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </div>
  );
}
