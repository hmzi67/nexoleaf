import {
  Video,
  Hammer,
  UserCheck,
  BookOpenCheck,
  Infinity,
  Clapperboard,
  Users2,
  Compass,
  MessageSquareText,
  Building2,
  Award,
  FolderGit2,
  type LucideIcon,
} from "lucide-react";

export type WhyUsItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const whyUs: WhyUsItem[] = [
  { title: "Live Interactive Classes", description: "Real-time sessions with active Q&A and discussion.", icon: Video },
  { title: "Hands-on Projects", description: "Learn by building, not just watching.", icon: Hammer },
  { title: "Industry Mentors", description: "Guidance from practitioners working in the field today.", icon: UserCheck },
  { title: "Real Case Studies", description: "Work through problems pulled from real industry scenarios.", icon: BookOpenCheck },
  { title: "Lifetime Resources", description: "Keep access to materials long after the program ends.", icon: Infinity },
  { title: "Recordings", description: "Never miss a session — replay anytime.", icon: Clapperboard },
  { title: "Community Access", description: "Join a network of learners and alumni worldwide.", icon: Users2 },
  { title: "Career Guidance", description: "Personalized roadmap planning for your career goals.", icon: Compass },
  { title: "Interview Preparation", description: "Mock interviews and curated question banks.", icon: MessageSquareText },
  { title: "Internship Opportunities", description: "Pathways into real internship placements.", icon: Building2 },
  { title: "Certificate", description: "Verifiable, industry-recognized certification.", icon: Award },
  { title: "Portfolio Building", description: "Leave with a portfolio that proves your skills.", icon: FolderGit2 },
];
