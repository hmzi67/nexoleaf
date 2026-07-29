import {
  Sprout,
  TrendingUp,
  Rocket,
  Hammer,
  Briefcase,
  BadgeCheck,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

export type LearningPathStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const learningPath: LearningPathStep[] = [
  {
    title: "Beginner",
    description: "Build core fundamentals with guided, structured lessons.",
    icon: Sprout,
  },
  {
    title: "Intermediate",
    description: "Apply concepts through real datasets and problem sets.",
    icon: TrendingUp,
  },
  {
    title: "Advanced",
    description: "Master specialized techniques and system design.",
    icon: Rocket,
  },
  {
    title: "Industry Projects",
    description: "Ship end-to-end projects mentored by industry experts.",
    icon: Hammer,
  },
  {
    title: "Internship",
    description: "Apply your skills in a real internship placement.",
    icon: Briefcase,
  },
  {
    title: "Certification",
    description: "Earn an industry-recognized, verifiable certificate.",
    icon: BadgeCheck,
  },
  {
    title: "Career Support",
    description: "Get resume reviews, mock interviews, and job referrals.",
    icon: LifeBuoy,
  },
];
