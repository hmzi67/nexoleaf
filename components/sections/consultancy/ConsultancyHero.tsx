"use client";

import { ArrowRight, FileText, BadgeCheck, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt3D, Depth } from "@/components/ui/Tilt3D";
import { ScrollRecede } from "@/components/ui/ScrollScene";
import { staggerContainer, fadeUp, swing3D, float3D } from "@/lib/motion";
import { consultancyHero, consultant } from "@/lib/data/consultancy";

export function ConsultancyHero() {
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

      <ScrollRecede className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div variants={staggerContainer(0.12, 0.1)} initial="hidden" animate="show">
          <Reveal variants={fadeUp}>
            <EyebrowBadge>{consultant.credential}</EyebrowBadge>
          </Reveal>

          <Reveal variants={fadeUp} className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Strategic AI &amp; Data Advisory, Backed By{" "}
            <span className="text-gradient">Two Decades of Research Leadership</span>
          </Reveal>

          <Reveal variants={fadeUp} className="mt-6 max-w-xl text-base text-foreground-secondary sm:text-lg">
            {consultant.name} brings Ph.D.-level expertise in artificial
            intelligence, machine learning, and data mining to every
            engagement as an HEC Approved PhD Supervisor and Associate
            Professor at NUCES, advising universities and technology teams on
            AI, computational intelligence, and machine vision.
          </Reveal>

          <Reveal variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <Button href={consultant.emailHref}>
              Book a Consultation
              <ArrowRight className="size-4" />
            </Button>
            <Button href="#credentials" variant="secondary">
              <FileText className="size-4" />
              View Full CV
            </Button>
          </Reveal>

          <Reveal variants={fadeUp} className="mt-12 flex flex-wrap gap-10">
            <div>
              <div className="text-3xl font-semibold text-foreground">
                <AnimatedCounter value={15} suffix="+" />
              </div>
              <p className="mt-1 text-sm text-foreground-secondary">
                Years Advisory Experience
              </p>
            </div>
            <div>
              <div className="text-3xl font-semibold text-foreground">Ph.D.</div>
              <p className="mt-1 text-sm text-foreground-secondary">
                Technical Leadership
              </p>
            </div>
          </Reveal>
        </motion.div>

        <Reveal variants={swing3D(1)} className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden
            className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-primary/25 via-brand-secondary/20 to-accent/20 blur-3xl"
          />

          <Tilt3D intensity={12} className="group relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-border">
              <img
                src={consultancyHero.photo}
                alt={consultant.name}
                loading="lazy"
                className="photo-duotone aspect-[3/4] w-full object-cover"
              />
              <div className="photo-duotone-overlay absolute inset-0" />
            </div>

            <Depth z={70} className="absolute -left-6 top-10">
              <motion.div animate={float3D}>
                <GlassCard
                  hover={false}
                  className="flex items-center gap-3 p-3 pr-4 shadow-xl shadow-black/10"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary text-white">
                    <BadgeCheck className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">HEC Approved</p>
                    <p className="text-xs text-foreground-secondary">PhD Supervisor</p>
                  </div>
                </GlassCard>
              </motion.div>
            </Depth>

            <Depth z={100} className="absolute -right-6 bottom-10">
              <motion.div animate={{ ...float3D, transition: { ...float3D.transition, delay: 1.2 } }}>
                <GlassCard
                  hover={false}
                  className="flex items-center gap-3 p-3 pr-4 shadow-xl shadow-black/10"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary text-white">
                    <GraduationCap className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">FAST NUCES</p>
                    <p className="text-xs text-foreground-secondary">Professor</p>
                  </div>
                </GlassCard>
              </motion.div>
            </Depth>
          </Tilt3D>
        </Reveal>
      </ScrollRecede>
    </section>
  );
}
