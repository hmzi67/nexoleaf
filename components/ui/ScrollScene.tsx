"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

/** Soft spring so scroll-linked transforms settle instead of tracking 1:1. */
const scrollSpring = { stiffness: 120, damping: 26, mass: 0.4 };

/**
 * Scroll-linked 3D tilt. The block enters the viewport hinged back, flattens
 * as it reaches centre, and recedes slightly on its way out — the rotation is
 * bound to scroll position rather than fired once, so it reads as depth the
 * user is moving through.
 *
 * `className` lands on the animated element itself, so this can be dropped
 * into a grid or flex layout in place of a plain wrapper without disturbing it.
 */
export function ScrollTilt({
  children,
  className,
  /** Degrees of rotateX at the entry edge. Keep low; this compounds visually. */
  angle = 7,
  /** Pixels the block recedes along Z at its furthest point. */
  depth = 80,
  perspective = 1400,
}: {
  children: ReactNode;
  className?: string;
  angle?: number;
  depth?: number;
  perspective?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [angle, 0, -angle * 0.5]),
    scrollSpring,
  );
  const z = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [-depth, 0, -depth * 0.5]),
    scrollSpring,
  );
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.85, 1], [0.5, 1, 1, 0.8]);

  if (reduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        rotateX,
        z,
        opacity,
        transformPerspective: perspective,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Vertical parallax. `speed` is how far the layer drifts relative to normal
 * scroll — larger values read as nearer the viewer.
 */
export function ScrollParallax({
  children,
  className,
  speed = 60,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useSpring(useTransform(scrollYProgress, [0, 1], [speed, -speed]), scrollSpring);

  if (reduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/**
 * Hero treatment: the block recedes into the page as the user scrolls past it,
 * handing focus to the content below rather than simply scrolling away.
 */
export function ScrollRecede({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 9]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);

  if (reduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        scale,
        rotateX,
        opacity,
        y,
        transformPerspective: 1400,
        transformOrigin: "center top",
      }}
    >
      {children}
    </motion.div>
  );
}
