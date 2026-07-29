import {
  BrainCircuit,
  ScanEye,
  Languages,
  Globe,
  ShieldCheck,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

export type StudentProject = {
  title: string;
  category: string;
  stack: string[];
  studentName: string;
  description: string;
  icon: LucideIcon;
  image: string;
};

const unsplashCover = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=800&h=500&auto=format&fit=crop`;

export const studentProjects: StudentProject[] = [
  {
    title: "AI Resume Screener",
    category: "Artificial Intelligence",
    stack: ["Python", "scikit-learn", "FastAPI"],
    studentName: "Layla Ahmed",
    description: "An ML-powered tool that ranks resumes against job descriptions.",
    icon: BrainCircuit,
    image: unsplashCover("photo-1620712943543-bcc4688e7485"),
  },
  {
    title: "Real-Time Defect Detector",
    category: "Computer Vision",
    stack: ["PyTorch", "OpenCV", "YOLOv8"],
    studentName: "Diego Fernandez",
    description: "Detects manufacturing defects from a live camera feed.",
    icon: ScanEye,
    image: unsplashCover("photo-1518770660439-4636190af475"),
  },
  {
    title: "Multilingual Support Bot",
    category: "NLP",
    stack: ["Transformers", "LangChain", "Next.js"],
    studentName: "Wei Zhang",
    description: "A customer support assistant fluent in six languages.",
    icon: Languages,
    image: unsplashCover("photo-1531746790731-6c087fecd65a"),
  },
  {
    title: "Learning Platform Clone",
    category: "Web Development",
    stack: ["Next.js", "Tailwind", "PostgreSQL"],
    studentName: "Ade Okafor",
    description: "A full-stack course marketplace with auth and payments.",
    icon: Globe,
    image: unsplashCover("photo-1547658719-da2b51169166"),
  },
  {
    title: "Network Intrusion Detector",
    category: "Cyber Security",
    stack: ["Python", "Scapy", "XGBoost"],
    studentName: "Nina Petrova",
    description: "Flags anomalous network traffic patterns in real time.",
    icon: ShieldCheck,
    image: unsplashCover("photo-1550751827-4bd374c3f58b"),
  },
  {
    title: "Sales Forecast Dashboard",
    category: "Data Science",
    stack: ["Pandas", "Prophet", "Plotly"],
    studentName: "Carlos Rivera",
    description: "An interactive dashboard forecasting quarterly sales.",
    icon: BarChart3,
    image: unsplashCover("photo-1551288049-bebda4e38f71"),
  },
];
