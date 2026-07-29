"use client";

import React from "react";
import { cn } from "@/lib/cn";
import { GridPattern } from "@/components/ui/grid-pattern";

export function GridCard({
  className,
  children,
  seed,
  ...props
}: React.ComponentProps<"div"> & {
  /**
   * Chooses which grid squares are filled. The upstream component randomises
   * this at render time, which makes the server and client markup disagree and
   * trips a hydration mismatch — pass a stable string (a title, a slug) so both
   * passes produce the same squares.
   */
  seed?: string;
}) {
  return (
    <div
      className={cn(
        "group relative isolate z-0 flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/70 px-5 py-4 backdrop-blur-xl transition-colors duration-75",
        className,
      )}
      {...props}
    >
      <div className="absolute inset-0">
        <div className="absolute -inset-[25%] -skew-y-12 [mask-image:linear-gradient(225deg,black,transparent)]">
          <GridPattern
            width={30}
            height={30}
            x={0}
            y={0}
            squares={patternFromSeed(seed ?? "", 5)}
            className="absolute inset-0 size-full translate-y-2 fill-border/50 stroke-border transition-transform duration-150 ease-out group-hover:translate-y-0"
          />
        </div>
        <div
          className={cn(
            "absolute -inset-[10%] opacity-0 blur-[50px] transition-opacity duration-150 group-hover:opacity-20",
            "bg-[conic-gradient(var(--brand-primary)_0deg,var(--brand-secondary)_117deg,var(--accent)_180deg,var(--brand-secondary)_240deg,var(--brand-primary)_360deg)]",
          )}
        />
      </div>
      {children}
    </div>
  );
}

/** Deterministic stand-in for the upstream `getRandomPattern`. */
function patternFromSeed(seed: string, length = 5): [x: number, y: number][] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619) >>> 0;
  }
  // xorshift32 — stays inside 32-bit ints, so it doesn't lose precision and
  // degenerate the way a plain `hash * bigConstant` does in JS floats.
  const next = () => {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    hash >>>= 0;
    return hash;
  };
  // Squares must be distinct: GridPattern keys them by coordinate, so a repeat
  // produces a duplicate-key error and a dropped square.
  const seen = new Set<string>();
  const squares: [x: number, y: number][] = [];
  for (let i = 0; squares.length < length && i < 64; i++) {
    const x = 7 + (next() % 4); // 7..10, matching the upstream range
    const y = 1 + (next() % 6); // 1..6
    const key = `${x}-${y}`;
    if (seen.has(key)) continue;
    seen.add(key);
    squares.push([x, y]);
  }
  return squares;
}
