import {
  Workflow,
  Database,
  ScanEye,
  GitBranch,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type DevelopmentService = {
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  href: string;
  icon: LucideIcon;
};

const contact = (subject: string) =>
  `mailto:hello@nexoleaf.io?subject=${encodeURIComponent(subject)}`;

export const developmentContactHref = contact("Starting a project with Nexoleaf");

export const developmentServices: DevelopmentService[] = [
  {
    title: "AI Automation & Workflows",
    tagline: "Turn manual processes into intelligent pipelines.",
    description:
      "We map the work your team repeats by hand, then replace it with pipelines that read, decide, and route on their own.",
    bullets: [
      "Process automation",
      "Document intelligence",
      "Workflow orchestration",
      "RPA integration",
    ],
    href: contact("AI Automation & Workflows enquiry"),
    icon: Workflow,
  },
  {
    title: "Applied Data & Analytics Systems",
    tagline: "Enterprise-grade intelligence built on your data.",
    description:
      "From warehouse to dashboard, we build the layer that turns scattered records into decisions your teams actually act on.",
    bullets: [
      "Data platform architecture",
      "Predictive analytics",
      "BI & dashboards",
      "CRM/ERP AI integration",
    ],
    href: contact("Data & Analytics Systems enquiry"),
    icon: Database,
  },
  {
    title: "Computer Vision & Industrial AI",
    tagline: "Vision systems built for real-world environments.",
    description:
      "Models trained for the shop floor, not the benchmark — dust, motion, uneven light, and throughput targets included.",
    bullets: [
      "Defect & quality detection",
      "Predictive maintenance",
      "Edge/IoT deployment",
      "Production optimization",
    ],
    href: contact("Computer Vision & Industrial AI enquiry"),
    icon: ScanEye,
  },
  {
    title: "MLOps & LLMOps",
    tagline: "From notebook to production, reliably.",
    description:
      "The unglamorous layer that keeps models useful after launch: shipped, watched, retrained, and versioned without drama.",
    bullets: [
      "Deployment pipelines",
      "Continuous training & versioning",
      "Monitoring & observability",
      "Scalable inference",
    ],
    href: contact("MLOps & LLMOps enquiry"),
    icon: GitBranch,
  },
  {
    title: "AI Strategy & Governance",
    tagline: "Ship AI you can defend.",
    description:
      "Know what your systems do, why they decided it, and how that stands up to a regulator, a board, or a customer.",
    bullets: [
      "Responsible-AI audits",
      "Bias & explainability review",
      "Compliance mapping",
      "Risk management",
    ],
    href: contact("AI Strategy & Governance enquiry"),
    icon: ShieldCheck,
  },
];
