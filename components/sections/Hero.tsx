"use client";

import { motion } from "motion/react";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { staggerContainer, fadeUp } from "@/lib/motion";

const chips = [
  { label: "24,000+ Learners" },
  { label: "380+ Workshops" },
  { label: "42+ Countries" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-primary/30 via-brand-secondary/20 to-accent/20 blur-3xl"
      />

      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center"
      >
        <motion.span
          variants={fadeUp}
          className="flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-sm text-foreground-secondary backdrop-blur-xl"
        >
          <Sparkles className="size-4 text-brand-primary" />
          Cohorts starting every month
        </motion.span>

        <motion.h1
          variants={fadeUp}
          className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl"
        >
          Master AI, Data Science &amp;{" "}
          <span className="text-gradient">Future Technologies.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="max-w-2xl text-lg leading-relaxed text-foreground-secondary"
        >
          Live, mentor-led training and hands-on workshops for university
          students, fresh graduates, and working professionals — built to take
          you from fundamentals to a real career in AI and technology.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
          <Button href="#programs">
            Explore Programs
            <ArrowRight className="size-4" />
          </Button>
          <Button href="#programs" variant="secondary">
            Enroll Now
          </Button>
          <Button href="#" variant="ghost">
            <PlayCircle className="size-4" />
            Watch Introduction
          </Button>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap justify-center gap-3">
          {chips.map((chip) => (
            <GlassCard key={chip.label} className="px-4 py-2 text-sm font-medium text-foreground-secondary">
              {chip.label}
            </GlassCard>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
