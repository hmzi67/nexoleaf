"use client";

import { useMemo, useState } from "react";
import { Star, Clock, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import SocialCards, { type CardItem } from "@/components/ui/card-fan-carousel";
import { programs, type Program } from "@/lib/data/programs";

const categories = ["All", ...new Set(programs.map((p) => p.category))];

/**
 * Overlay laid over each fan card. Kept text-only and bottom-anchored — the
 * cards rotate and scale, so anything centred or full-bleed reads as crooked.
 */
function ProgramFace({ program }: { program: Program }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-end">
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
      />

      <span className="absolute left-4 top-4 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white ring-1 ring-white/20 backdrop-blur">
        {program.level}
      </span>

      <div className="relative flex flex-col gap-1.5 p-5">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-brand-secondary">
          {program.category}
        </span>
        <h3 className="text-base font-semibold leading-snug text-white">
          {program.title}
        </h3>
        <div className="mt-1 flex items-center gap-3 text-[11px] text-white/75">
          <span className="flex items-center gap-1">
            <Clock className="size-3" />
            {program.duration}
          </span>
          <span className="flex items-center gap-1">
            <Star className="size-3 fill-brand-secondary text-brand-secondary" />
            {program.rating}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-3">
          <span className="text-lg font-semibold text-white">{program.price}</span>
          <span className="flex items-center gap-1 text-xs font-semibold text-white/85">
            Enroll <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function FeaturedPrograms() {
  const [active, setActive] = useState("All");

  // The carousel keys its internal effect off the `cards` identity, so this
  // must stay referentially stable across renders or the entry animation
  // restarts on every re-render.
  const cards: CardItem[] = useMemo(() => {
    const filtered =
      active === "All" ? programs : programs.filter((p) => p.category === active);
    return filtered.map((program) => ({
      imgUrl: program.image,
      alt: program.title,
      linkUrl: "#programs",
      content: <ProgramFace program={program} />,
    }));
  }, [active]);

  return (
    <section id="programs" className="overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Programs"
            title="Programs Built for Outcomes"
            subtitle="Structured, mentor-led programs across the technologies shaping the next decade."
            align="left"
          />
          <a
            href="#programs"
            className="hidden shrink-0 items-center gap-2 rounded-full border border-foreground/25 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-secondary sm:inline-flex"
          >
            View All Programs
            <ArrowRight className="size-4" />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active === category
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-border bg-surface/60 text-foreground-secondary hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Remounting on filter change resets the carousel's internal centre
          index, which is seeded from card count at mount time. */}
      <SocialCards key={active} cards={cards} />
    </section>
  );
}
