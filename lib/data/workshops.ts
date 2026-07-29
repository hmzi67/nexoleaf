export type Workshop = {
  title: string;
  date: string;
  time: string;
  format: "Online" | "On Campus" | "Hybrid";
  seatsLeft: number;
  category: string;
};

export const workshops: Workshop[] = [
  {
    title: "Prompt Engineering for Production LLM Apps",
    date: "Aug 2, 2026",
    time: "6:00 PM GMT",
    format: "Online",
    seatsLeft: 24,
    category: "Generative AI",
  },
  {
    title: "Building Autonomous Agents with Tool Use",
    date: "Aug 9, 2026",
    time: "5:30 PM GMT",
    format: "Online",
    seatsLeft: 12,
    category: "Agentic AI",
  },
  {
    title: "Intro to Neural Networks Hands-On Lab",
    date: "Aug 16, 2026",
    time: "10:00 AM GMT",
    format: "Hybrid",
    seatsLeft: 30,
    category: "Machine Learning",
  },
  {
    title: "Kubernetes for AI Workloads",
    date: "Aug 23, 2026",
    time: "4:00 PM GMT",
    format: "Online",
    seatsLeft: 18,
    category: "DevOps",
  },
  {
    title: "Computer Vision Sprint: Object Detection",
    date: "Aug 30, 2026",
    time: "11:00 AM GMT",
    format: "On Campus",
    seatsLeft: 9,
    category: "Computer Vision",
  },
  {
    title: "Ethical Hacking Fundamentals Workshop",
    date: "Sep 6, 2026",
    time: "6:30 PM GMT",
    format: "Online",
    seatsLeft: 21,
    category: "Cyber Security",
  },
];
