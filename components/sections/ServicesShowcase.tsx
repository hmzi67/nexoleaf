import { ArrowRight, ChevronDown, MoreHorizontal, X } from "lucide-react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Button } from "@/components/ui/Button";
import { fadeUp } from "@/lib/motion";

const cardPhoto =
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=900&h=700&auto=format&fit=crop";

const bars = [
  { month: "Jan", height: 38, badge: "+4%" },
  { month: "Feb", height: 55, badge: "+9%" },
  { month: "Mar", height: 82, badge: "+14%" },
  { month: "Apr", height: 62, badge: "+7%" },
  { month: "May", height: 70, badge: "+11%" },
];

function BarChartMock() {
  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] text-white/60">Enrollments</p>
          <p className="text-lg font-bold text-white">1,240</p>
        </div>
        <span className="flex items-center gap-1 rounded-full border border-white/15 bg-black/40 px-2 py-1 text-[10px] text-white/70">
          Month
          <ChevronDown className="size-3" />
        </span>
      </div>

      <div className="relative mt-4 flex flex-1 items-end justify-between gap-2">
        {bars.map((bar, i) => (
          <div key={bar.month} className="relative flex flex-1 flex-col items-center gap-1.5">
            <span className="rounded-full bg-brand-secondary/90 px-1.5 py-0.5 text-[9px] font-semibold text-background">
              {bar.badge}
            </span>
            <div
              style={{ height: `${bar.height}%` }}
              className="w-full rounded-t-sm bg-gradient-to-t from-brand-primary to-brand-secondary/70"
            />
            <span className="text-[9px] text-white/50">{bar.month}</span>
            {i === 2 ? (
              <div className="absolute -top-16 left-1/2 z-10 w-32 -translate-x-1/2 rounded-lg border border-white/10 bg-black/85 p-2 text-left shadow-xl">
                <p className="text-[9px] font-semibold text-white">March 2026</p>
                <p className="mt-1 text-[9px] text-white/60">New Enrollments 340</p>
                <p className="text-[9px] text-white/60">Completion Rate 92%</p>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

const pipelineSteps = [
  { title: "Fundamentals", description: "Core concepts and guided lessons." },
  { title: "Applied Projects", description: "Real datasets, real deliverables." },
  { title: "Career Prep", description: "Portfolio, interviews, placement." },
];

function PipelineMock() {
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-4">
      {pipelineSteps.map((step, i) => (
        <div
          key={step.title}
          style={{ marginLeft: `${i * 10}px`, marginRight: `${(pipelineSteps.length - 1 - i) * 10}px` }}
          className="flex items-center justify-between rounded-lg border border-white/10 bg-black/50 px-3 py-2.5 shadow-md"
        >
          <div>
            <p className="text-[11px] font-semibold text-white">{step.title}</p>
            <p className="text-[9px] text-white/55">{step.description}</p>
          </div>
          <MoreHorizontal className="size-3.5 shrink-0 text-white/40" />
        </div>
      ))}
    </div>
  );
}

function StatChartMock() {
  const points = [20, 35, 30, 48, 40, 60, 52, 68];
  const path = points
    .map((p, i) => `${(i / (points.length - 1)) * 100},${100 - p}`)
    .join(" ");

  return (
    <div className="relative flex h-full flex-col justify-between p-4">
      <div>
        <p className="text-[10px] text-white/60">Job Placement Tracking · Jun 2026</p>
        <p className="mt-1 text-lg font-bold text-white">
          92% <span className="text-xs font-medium text-white/50">/ placed</span>
        </p>
      </div>

      <div className="relative mt-3 h-16 w-full">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          <polyline
            points={path}
            fill="none"
            stroke="var(--brand-secondary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={(6 / (points.length - 1)) * 100}
            cy={100 - points[6]}
            r="3.5"
            fill="var(--brand-secondary)"
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>

        <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-black/80 px-2.5 py-1 text-[9px] font-medium text-white shadow-lg">
          Placements engaging +2%
          <ArrowRight className="size-2.5 -rotate-45" />
          <X className="size-2.5 text-white/40" />
        </div>
      </div>
    </div>
  );
}

const services = [
  {
    title: "Live Cohort Learning",
    description: "Structured, mentor-led cohorts with real accountability every week.",
    mock: BarChartMock,
  },
  {
    title: "Structured Curriculum",
    description: "A staged path from fundamentals to a portfolio-ready capstone.",
    mock: PipelineMock,
  },
  {
    title: "Career Outcomes",
    description: "Resume support, mock interviews, and a job referral network.",
    mock: StatChartMock,
  },
];

export function ServicesShowcase() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <Reveal variants={fadeUp}>
            <EyebrowBadge>Services</EyebrowBadge>
            <h2 className="mt-4 max-w-md text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
              Modernize How You Learn & Grow.
            </h2>
          </Reveal>

          <Reveal variants={fadeUp} className="flex flex-col items-start gap-4 sm:items-end">
            <p className="max-w-[350px] text-sm text-foreground-secondary sm:text-right">
              Everything you need to go from first line of code to a real
              career — built as one connected system.
            </p>
            <Button href="/#programs">
              View Services
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3" stagger={0.1}>
          {services.map((service) => (
            <Reveal key={service.title} variants={fadeUp}>
              <GlassCard className="flex h-full flex-col overflow-hidden rounded-[20px] p-0">
                <div className="relative h-44 w-full">
                  <img
                    src={cardPhoto}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-md"
                  />
                  <div className="absolute inset-0 bg-background/70" />
                  <div className="relative h-full">
                    <service.mock />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2 bg-surface p-6">
                  <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    {service.description}
                  </p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
