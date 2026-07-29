import {
  BrainCircuit,
  Database,
  Cpu,
  ScanEye,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

const unsplash = (id: string, w = 900, h = 700) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&h=${h}&auto=format&fit=crop`;

export const consultant = {
  name: "Dr. Hammad Majeed",
  title: "Associate Professor, National University of Computer and Emerging Sciences (NUCES)",
  credential: "HEC Approved PhD Supervisor",
  email: "hammad.majeed@nu.edu.pk",
  phone: "+9251 111 128 128",
  phoneExt: "672",
  phoneHref: "tel:+925111128128",
  emailHref: "mailto:hammad.majeed@nu.edu.pk",
  summary:
    "With a Ph.D. from the University of Limerick and nearly two decades in applied AI research, Dr. Majeed brings rigorous, data-driven thinking to every engagement. As an Associate Professor at NUCES and an HEC Approved PhD Supervisor, he advises universities, research teams, and technology organizations on artificial intelligence, machine learning, and data-driven decision-making — translating deep academic expertise into outcomes that hold up outside the lab.",
  focusAreas: [
    "Artificial Intelligence",
    "Computational Intelligence",
    "Machine Learning",
    "Data Mining & Knowledge Discovery",
    "Evolutionary Gaming",
    "Machine Vision & Robotics",
  ],
};

export const consultancyHero = {
  photo: "/professor/hammad.jpeg",
};

export const education = [
  {
    degree: "Ph.D., Computer Science",
    institution: "University of Limerick, Ireland",
    year: "2007",
  },
  {
    degree: "B.S., Software Engineering",
    institution: "National University of Science & Technology (NUST), Islamabad",
    year: "1999",
  },
];

export const consultancyClients = [
  { name: "Public & Private Universities" },
  { name: "AI Research Labs" },
  { name: "Enterprise Technology Teams" },
  { name: "Healthcare & Fintech Innovators" },
  { name: "Robotics & Automation Firms" },
  { name: "Government & Public Sector Agencies" },
];

export const differentiators = [
  "Ph.D.-level rigor applied to real, production-scale problems — not just theory.",
  "HEC Approved PhD Supervisor with a track record of guiding original research to completion.",
  "Two decades bridging academic research and industry-ready AI, data, and vision systems.",
];

export const problemPhoto = "/professor/workshop.png";

export type ConsultancyService = {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
};

export const consultancyServices: ConsultancyService[] = [
  {
    eyebrow: "Strategy",
    title: "AI & Machine Learning Strategy",
    description:
      "A rigorous, technically grounded roadmap for adopting AI and ML — matched to your data, infrastructure, and business goals.",
    icon: BrainCircuit,
    image: unsplash("photo-1620712943543-bcc4688e7485"),
  },
  {
    eyebrow: "Data",
    title: "Data Mining & Knowledge Discovery",
    description:
      "Structured methods for extracting reliable, actionable patterns from complex datasets — grounded in peer-reviewed technique.",
    icon: Database,
    image: unsplash("photo-1551288049-bebda4e38f71"),
  },
  {
    eyebrow: "Computation",
    title: "Computational Intelligence Solutions",
    description:
      "Evolutionary computing, fuzzy systems, and heuristic search applied to optimization problems that resist conventional methods.",
    icon: Cpu,
    image: unsplash("photo-1518770660439-4636190af475"),
  },
  {
    eyebrow: "Vision",
    title: "Machine Vision & Robotics Advisory",
    description:
      "Technical guidance on perception systems and robotics pipelines — from feasibility assessment through deployment review.",
    icon: ScanEye,
    image: unsplash("photo-1531746790731-6c087fecd65a"),
  },
  {
    eyebrow: "Academic",
    title: "Research & Academic Consulting",
    description:
      "PhD supervision, technical R&D guidance, and methodology review for institutions and teams pursuing original research.",
    icon: GraduationCap,
    image: unsplash("photo-1523240795612-9a054b0db644", 1400, 700),
  },
];

export const consultancyTestimonials = [
  {
    name: "S. Ahmed",
    role: "PhD Candidate, Computer Science",
    quote:
      "Dr. Majeed's supervision pushed the rigor of my research further than I thought possible. His feedback was exacting, but every round of revision made the work genuinely stronger.",
    photo: unsplash("photo-1568602471122-7832951cc4c5", 200, 200),
  },
  {
    name: "R. Fernandes",
    role: "Director of Engineering, AI Startup",
    quote:
      "We brought him in to review our machine vision pipeline before a major deployment. He found architectural issues our own team had missed and gave us a clear path to fix them.",
    photo: unsplash("photo-1633332755192-727a05c4013d", 200, 200),
  },
  {
    name: "L. Chen",
    role: "Research Collaborator, Robotics Lab",
    quote:
      "Working with Dr. Majeed on evolutionary computing methods gave our project a level of technical grounding that held up under peer review — and under production load.",
    photo: unsplash("photo-1615109398623-88346a601842", 200, 200),
  },
];

export type CaseStudy = {
  client: string;
  category: string;
  result: string;
  image: string;
};

export const caseStudies: CaseStudy[] = [
  {
    client: "AI Diagnostics Research Initiative",
    category: "Machine Learning",
    result: "Methodology adopted for a clinical pilot study",
    image: unsplash("photo-1553877522-43269d4ea984"),
  },
  {
    client: "Robotics Vision System",
    category: "Machine Vision & Robotics",
    result: "Significant gains in defect-detection accuracy",
    image: unsplash("photo-1607703703674-df96af81dffa"),
  },
  {
    client: "Enterprise Data Mining Framework",
    category: "Data Mining & Knowledge Discovery",
    result: "Actionable insights delivered across three business units",
    image: unsplash("photo-1521737604893-d14cc237f11d"),
  },
  {
    client: "Doctoral Thesis & Technical Review Program",
    category: "Research & Academic Consulting",
    result: "Multiple theses guided through to successful defense",
    image: unsplash("photo-1541339907198-e08756dedf3f"),
  },
];

export const consultancyStats = [
  { label: "Years in Academic & Applied Research", value: "19+" },
  { label: "HEC-Approved Supervisor Status", value: "PhD" },
  { label: "Core Research & Advisory Focus Areas", value: "6" },
  { label: "Ph.D., University of Limerick", value: "2007" },
];

export type Insight = {
  title: string;
  category: string;
  date: string;
  image: string;
};

export const insights: Insight[] = [
  {
    title: "How evolutionary algorithms are reshaping game AI",
    category: "Computational Intelligence",
    date: "Jun 2026",
    image: unsplash("photo-1519389950473-47ba0277781c"),
  },
  {
    title: "A practical framework for knowledge discovery in enterprise data",
    category: "Data Mining",
    date: "May 2026",
    image: unsplash("photo-1600880292089-90a7e086ee0c"),
  },
  {
    title: "Bridging academic research and industry-ready machine vision",
    category: "Machine Vision & Robotics",
    date: "Apr 2026",
    image: unsplash("photo-1521791055366-0d553872125f"),
  },
];
