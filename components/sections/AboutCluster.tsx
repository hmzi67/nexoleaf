"use client";

import { motion } from "motion/react";
import { Users } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { Avatar } from "@/components/ui/Avatar";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { fadeUp, fadeIn, scaleIn, hoverLift } from "@/lib/motion";

export function AboutCluster() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal variants={fadeUp}>
              <EyebrowBadge>About</EyebrowBadge>
            </Reveal>
            <Reveal
              variants={fadeUp}
              className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Great careers are built on real skills. We combine structured
              curriculum, live mentorship, and hands-on practice to help you
              move faster.
            </Reveal>
          </div>

          <Reveal variants={fadeUp} className="flex items-center gap-3 rounded-full border border-border bg-surface-secondary py-2 pl-2 pr-4">
            <div className="flex -space-x-2">
              <Avatar initials="AR" size="sm" />
              <Avatar initials="MC" size="sm" />
              <Avatar initials="PN" size="sm" />
            </div>
            <span className="text-sm text-foreground-secondary">
              Chosen by <span className="font-semibold text-foreground">24,000+</span> learners worldwide
            </span>
          </Reveal>
        </div>

        <RevealGroup className="relative mt-20 grid grid-cols-1 items-center gap-16 sm:grid-cols-2 lg:grid-cols-[1fr_1.4fr_1fr]" stagger={0.1}>
          <Reveal variants={fadeIn} className="relative mx-auto w-full max-w-xs sm:justify-self-end lg:justify-self-auto">
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-full bg-brand-primary/15 blur-3xl"
            />
            <motion.div
              whileHover={hoverLift}
              className="relative overflow-hidden rounded-full border border-border"
            >
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=500&h=500&auto=format&fit=crop"
                alt="Mentor guiding a student"
                loading="lazy"
                className="photo-duotone aspect-square w-full object-cover"
              />
              <div className="photo-duotone-overlay absolute inset-0" />
            </motion.div>
          </Reveal>

          <Reveal variants={fadeUp} className="relative">
            <span
              aria-hidden
              className="dotted-line-v absolute -top-10 left-1/2 hidden h-10 -translate-x-1/2 lg:block"
            />
            <GlassCard hover={false} className="mx-auto max-w-sm rounded-[2rem] p-8 text-center">
              <p className="text-base text-foreground-secondary">
                We help learners go from fundamentals to job-ready skills
                through structured, live cohorts and real mentorship — not
                passive video courses.
              </p>
            </GlassCard>
            <span
              aria-hidden
              className="dotted-line-v absolute -bottom-10 left-1/2 hidden h-10 -translate-x-1/2 lg:block"
            />
          </Reveal>

          <Reveal variants={scaleIn} className="relative mx-auto sm:justify-self-start lg:justify-self-auto">
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-full bg-brand-secondary/15 blur-3xl"
            />
            <motion.div
              whileHover={hoverLift}
              className="flex size-44 flex-col items-center justify-center gap-1 rounded-full border border-border bg-surface text-center"
            >
              <Users className="size-5 text-brand-secondary" />
              <span className="text-3xl font-bold text-foreground">24,000+</span>
              <span className="max-w-[8rem] text-xs text-foreground-secondary">
                Students Trained Worldwide
              </span>
            </motion.div>
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}
