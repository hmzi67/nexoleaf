"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { staggerContainer, fadeUp, easePremium } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface AnnotationPill {
  label: string;
  className: string;
}

interface ResponsiveHeroBannerProps {
  backgroundImageUrl?: string;
  title?: string;
  titleLine2?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  className?: string;
}

const annotations: AnnotationPill[] = [
  { label: "AI & Machine Learning", className: "left-[3%] top-[14%] sm:left-[6%]" },
  { label: "Career Outcomes", className: "left-1/2 top-[30%] -translate-x-1/2 sm:left-[54%] sm:translate-x-0" },
  { label: "Hands-on Projects", className: "right-[3%] top-[46%] sm:right-[6%]" },
  { label: "Live Mentorship", className: "left-[4%] top-[58%] sm:left-[7%]" },
  { label: "Global Community", className: "bottom-[3%] left-1/2 -translate-x-1/2" },
];

function AnnotationPillView({ item, delay }: { item: AnnotationPill; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: easePremium }}
      className={cn("absolute z-10 hidden sm:block", item.className)}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.6, delay, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3.5 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-sm"
      >
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
          <Sparkles className="size-3" />
        </span>
        {item.label}
      </motion.div>
    </motion.div>
  );
}

const ResponsiveHeroBanner: React.FC<ResponsiveHeroBannerProps> = ({
  backgroundImageUrl = "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2400&auto=format&fit=crop",
  title = "Master AI, Data Science",
  titleLine2 = "& Future Technologies",
  description = "Live, mentor-led training and hands-on workshops for university students, fresh graduates, and working professionals.",
  primaryButtonText = "Explore Programs",
  primaryButtonHref = "#programs",
  secondaryButtonText = "Watch Introduction",
  secondaryButtonHref = "#",
  className,
}) => {
  return (
    <section
      className={cn(
        "relative isolate flex min-h-screen w-full flex-col overflow-hidden bg-background pt-32 sm:pt-40",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />

      <motion.div
        variants={staggerContainer(0.12, 0.05)}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-3xl px-6 text-center"
      >
        <motion.h1
          variants={fadeUp}
          className="text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl"
        >
          {title}
          <br />
          {titleLine2}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-xl text-base text-foreground-secondary sm:text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Button href={primaryButtonHref} className="!bg-brand-primary !text-white hover:!bg-brand-primary/90">
            {primaryButtonText}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button href={secondaryButtonHref} variant="secondary" className="!border-foreground/25 !text-foreground">
            <PlayCircle className="size-4" />
            {secondaryButtonText}
          </Button>
        </motion.div>
      </motion.div>

      <div className="relative mt-10 flex-1 sm:mt-14">
        <div className="relative mx-auto h-full min-h-[440px] w-full max-w-5xl px-6 sm:min-h-[520px]">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: easePremium }}
            className="absolute inset-x-6 inset-y-0 overflow-hidden [mask-image:radial-gradient(ellipse_78%_85%_at_50%_30%,black_55%,transparent_100%)]"
          >
            <img
              src={backgroundImageUrl}
              alt="Learner working on an AI project with a mentor"
              className="photo-duotone h-full w-full object-cover object-top"
            />
            <div className="photo-duotone-overlay absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background" />
          </motion.div>

          {annotations.map((item, i) => (
            <AnnotationPillView key={item.label} item={item} delay={0.5 + i * 0.15} />
          ))}

          <div className="mt-4 grid grid-cols-2 gap-2 px-2 sm:hidden">
            {annotations.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-2 text-xs font-medium text-white"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
                  <Sparkles className="size-3" />
                </span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResponsiveHeroBanner;
