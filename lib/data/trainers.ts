export type Trainer = {
  name: string;
  title: string;
  expertise: string;
  experience: string;
  initials: string;
  photo: string;
};

const unsplashFace = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=400&h=400&auto=format&fit=crop`;

export const trainers: Trainer[] = [
  { name: "Dr. Amina Rahman", title: "Lead AI Instructor", expertise: "Artificial Intelligence", experience: "12+ years", initials: "AR", photo: unsplashFace("photo-1573496359142-b8d87734a5a2") },
  { name: "Marcus Chen", title: "Generative AI Specialist", expertise: "LLMs & Diffusion Models", experience: "8+ years", initials: "MC", photo: unsplashFace("photo-1500648767791-00dcc994a43e") },
  { name: "Priya Nair", title: "Agentic Systems Architect", expertise: "Multi-Agent AI", experience: "9+ years", initials: "PN", photo: unsplashFace("photo-1580489944761-15a19d654956") },
  { name: "Dr. Elena Vasquez", title: "Senior ML Instructor", expertise: "Machine Learning", experience: "14+ years", initials: "EV", photo: unsplashFace("photo-1494790108377-be9c29b29330") },
  { name: "Rahul Mehta", title: "Data Science Lead", expertise: "Applied Data Science", experience: "10+ years", initials: "RM", photo: unsplashFace("photo-1519085360753-af0119f7cbe7") },
  { name: "Dr. Hana Suzuki", title: "Computer Vision Researcher", expertise: "Computer Vision", experience: "11+ years", initials: "HS", photo: unsplashFace("photo-1544005313-94ddf0286df2") },
  { name: "Omar Farouk", title: "NLP Engineer & Instructor", expertise: "Natural Language Processing", experience: "7+ years", initials: "OF", photo: unsplashFace("photo-1507003211169-0a1dd7228f2d") },
  { name: "Lena Kowalski", title: "Security Architect", expertise: "Cyber Security", experience: "13+ years", initials: "LK", photo: unsplashFace("photo-1508214751196-bcfd4ca60f91") },
];
