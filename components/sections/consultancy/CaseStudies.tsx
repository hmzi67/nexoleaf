import { ArrowUpRight, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Tilt3D, Depth } from "@/components/ui/Tilt3D";
import { ScrollTilt } from "@/components/ui/ScrollScene";
import { fadeUp, tiltUp3D } from "@/lib/motion";
import { caseStudies, consultant } from "@/lib/data/consultancy";

export function CaseStudies() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal variants={fadeUp} className="max-w-xl">
            <span className="text-sm font-medium uppercase tracking-wide text-brand-primary">
              Research & Advisory Outcomes
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Research That Holds Up in Production
            </h2>
            <p className="mt-3 text-lg text-foreground-secondary">
              A look at the engagements and academic collaborations
              representative of Dr. Majeed&apos;s advisory work.
            </p>
          </Reveal>
          <Reveal variants={fadeUp}>
            <a
              href={consultant.emailHref}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-primary/25 transition-opacity hover:opacity-90"
            >
              Let&apos;s Work Together
              <ArrowRight className="size-4" />
            </a>
          </Reveal>
        </div>

        <ScrollTilt angle={8} depth={110} className="mt-12">
        <RevealGroup
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          stagger={0.06}
        >
          {caseStudies.map((study) => (
            <Reveal
              key={study.client}
              variants={tiltUp3D}
              className="w-[280px] shrink-0 snap-start sm:w-[320px]"
            >
              <Tilt3D intensity={9} className="group h-full">
              <GlassCard className="h-full overflow-hidden p-0">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.client}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur">
                    {study.category}
                  </span>
                  <Depth z={40} className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-white">{study.client}</p>
                      <p className="mt-1 text-xs text-white/75">{study.result}</p>
                    </div>
                    <a
                      href={consultant.emailHref}
                      aria-label={`Inquire about ${study.client}`}
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-neutral-900 transition-transform group-hover:scale-105"
                    >
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Depth>
                </div>
              </GlassCard>
              </Tilt3D>
            </Reveal>
          ))}
        </RevealGroup>
        </ScrollTilt>
      </div>
    </section>
  );
}
