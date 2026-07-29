import {
  Microscope,
  Layers,
  Hammer,
  Eye,
  Building2,
  Scaling,
  type LucideIcon,
} from "lucide-react";

export type WhyPartnerItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const whyPartner: WhyPartnerItem[] = [
  {
    title: "Research-Grade Rigor",
    description: "Methods that hold up to peer review, applied to production problems.",
    icon: Microscope,
  },
  {
    title: "Full-Stack & AI In One Team",
    description: "Models, data plumbing, and the product around them — no handoffs between vendors.",
    icon: Layers,
  },
  {
    title: "Applied, Not Theoretical",
    description: "We ship systems that run every day, not proofs of concept that stall after the demo.",
    icon: Hammer,
  },
  {
    title: "No Black-Box Delivery",
    description: "Open repos, shared decisions, and documentation your team can carry forward alone.",
    icon: Eye,
  },
  {
    title: "Research & Industry Track Record",
    description: "Work spanning academic labs and commercial engineering teams, in both directions.",
    icon: Building2,
  },
  {
    title: "Right-Sized Engagements",
    description: "Start with a two-week audit or commission the full build — the scope bends to your problem.",
    icon: Scaling,
  },
];
