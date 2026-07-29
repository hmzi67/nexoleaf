import type { Transition, Variants } from "motion/react";

export const easePremium: Transition["ease"] = [0.16, 1, 0.3, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easePremium },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: easePremium } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easePremium },
  },
};

export function staggerContainer(
  stagger = 0.1,
  delay = 0.05,
): Variants {
  return {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };
}

export const viewportOnce = { once: true, margin: "-80px" };

export const hoverLift = {
  y: -6,
  transition: { duration: 0.25, ease: "easeOut" as const },
};

/**
 * 3D entrances. These animate rotateX/rotateY, so the element's parent must
 * establish a perspective — use the `perspective-*` utilities or `perspective`
 * from this file. Without it the rotation flattens into a scale.
 */
export const perspective = { perspective: 1200 } as const;

/** Card tips up from below, as if hinged at its bottom edge. */
export const tiltUp3D: Variants = {
  hidden: { opacity: 0, y: 40, rotateX: -14, transformPerspective: 1200 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transformPerspective: 1200,
    transition: { duration: 0.7, ease: easePremium },
  },
};

/** Panel swings in around its vertical axis. `dir` flips the hinge side. */
export function swing3D(dir: 1 | -1 = 1): Variants {
  return {
    hidden: {
      opacity: 0,
      rotateY: 18 * dir,
      x: 32 * dir,
      transformPerspective: 1200,
    },
    show: {
      opacity: 1,
      rotateY: 0,
      x: 0,
      transformPerspective: 1200,
      transition: { duration: 0.8, ease: easePremium },
    },
  };
}

/** Rises toward the viewer along Z while settling out of a corner tilt. */
export const liftIn3D: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    rotateX: -10,
    rotateY: 8,
    transformPerspective: 1200,
  },
  show: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    transformPerspective: 1200,
    transition: { duration: 0.75, ease: easePremium },
  },
};

/** Slow ambient float for decorative depth layers. */
export const float3D = {
  y: [0, -10, 0],
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
};
