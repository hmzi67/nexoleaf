"use client";

import { useState } from "react";
import { Star, Quote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { consultancyTestimonials } from "@/lib/data/consultancy";

export function TestimonialSection() {
  const [active, setActive] = useState(0);
  const testimonial = consultancyTestimonials[active];

  return (
    <section className="bg-gradient-to-br from-brand-primary/10 via-brand-secondary/10 to-accent/10 py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <div className="flex justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-brand-secondary text-brand-secondary" />
          ))}
        </div>

        <Quote className="mx-auto mt-6 size-8 text-brand-primary/40" />

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <p className="mt-4 text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
              &ldquo;{testimonial.quote}&rdquo;
            </p>

            <div className="mt-8 flex items-center justify-center gap-3">
              <Avatar
                initials={testimonial.name.split(" ").map((n) => n[0]).join("")}
                src={testimonial.photo}
                alt={testimonial.name}
                size="md"
              />
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-xs text-foreground-secondary">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex justify-center gap-2">
          {consultancyTestimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show testimonial from ${t.name}`}
              className={cn(
                "h-2 rounded-full transition-all",
                i === active ? "w-6 bg-brand-primary" : "w-2 bg-brand-primary/30",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
