"use client";

import { useState } from "react";
import {
  Video,
  ClipboardList,
  HelpCircle,
  Trophy,
  Users2,
  MessageSquareHeart,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { GlassCard } from "@/components/ui/GlassCard";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { Reveal } from "@/components/ui/Reveal";
import { fadeIn } from "@/lib/motion";
import { cn } from "@/lib/cn";

const experience = [
  { title: "Live Sessions", description: "Interactive classes with instructors, not pre-recorded lectures.", icon: Video },
  { title: "Assignments", description: "Applied exercises after every module to reinforce concepts.", icon: ClipboardList },
  { title: "Weekly Quizzes", description: "Short checkpoints to track your understanding as you go.", icon: HelpCircle },
  { title: "Capstone Projects", description: "A portfolio-ready project to showcase your skills.", icon: Trophy },
  { title: "Team Collaboration", description: "Work in small groups on real, collaborative problems.", icon: Users2 },
  { title: "Mentorship & Feedback", description: "1:1 guidance and detailed feedback on your work.", icon: MessageSquareHeart },
];

export function LearningExperience() {
  const [index, setIndex] = useState(0);
  const step = experience[index];
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + experience.length) % experience.length);

  return (
    <section id="how-we-work" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <EyebrowBadge>How We Work</EyebrowBadge>
        <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          The System That Drives Learning
        </h2>
        <p className="mt-3 max-w-xl text-lg text-foreground-secondary">
          A structured approach to career growth, built around real
          accountability at every step.
        </p>

        <div className="relative mt-16">
          <Reveal variants={fadeIn} className="relative">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-border sm:aspect-[21/9]">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&h=700&auto=format&fit=crop"
                alt="Mentor guiding students through a live coding session"
                loading="lazy"
                className="photo-duotone h-full w-full object-cover"
              />
              <div className="photo-duotone-overlay absolute inset-0" />
            </div>
          </Reveal>

          <GlassCard
            hover={false}
            className="relative z-10 mx-auto -mt-16 flex w-full max-w-sm flex-col gap-4 p-6 sm:absolute sm:right-8 sm:top-1/2 sm:-mt-0 sm:-translate-y-1/2"
          >
            <div className="relative flex items-center justify-between">
              <span
                aria-hidden
                className="absolute -right-2 -top-2 size-16 rounded-full border border-dashed border-brand-secondary/30"
              />
              <span className="flex size-11 items-center justify-center rounded-full bg-brand-primary/15 text-brand-secondary">
                <step.icon className="size-5" />
              </span>
              <span className="text-xs font-medium text-foreground-secondary">
                {String(index + 1).padStart(2, "0")} / {String(experience.length).padStart(2, "0")}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm text-foreground-secondary">{step.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-2 flex items-center gap-2 border-t border-border pt-4">
              {[-1, 1].map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => go(dir as 1 | -1)}
                  aria-label={dir === -1 ? "Previous" : "Next"}
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full border border-border text-foreground-secondary transition-colors hover:border-brand-secondary hover:text-foreground",
                  )}
                >
                  {dir === -1 ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
                </button>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
