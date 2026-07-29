export type Testimonial = {
  name: string;
  quote: string;
  outcome: string;
  initials: string;
  photo: string;
};

const unsplashFace = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=200&h=200&auto=format&fit=crop`;

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Kim",
    quote:
      "The mentorship and project-based curriculum gave me the confidence and portfolio to land my first ML role.",
    outcome: "Now working as a Machine Learning Engineer",
    initials: "SK",
    photo: unsplashFace("photo-1489424731084-a5d8b219a5bb"),
  },
  {
    name: "Ibrahim Yusuf",
    quote:
      "I went from knowing basic Python to shipping a full agentic AI project in twelve weeks. The mentors made the difference.",
    outcome: "Now working as an AI Engineer",
    initials: "IY",
    photo: unsplashFace("photo-1472099645785-5658abf4ff4e"),
  },
  {
    name: "Chloe Bennett",
    quote:
      "The interview prep and career support were as valuable as the technical content. I felt genuinely ready.",
    outcome: "Now working as a Data Scientist",
    initials: "CB",
    photo: unsplashFace("photo-1534528741775-53994a69daeb"),
  },
  {
    name: "Rohan Kapoor",
    quote:
      "Hands-on labs and real case studies made abstract concepts click. Best investment I've made in my career.",
    outcome: "Now working as a Cloud Engineer",
    initials: "RK",
    photo: unsplashFace("photo-1531123897727-8f129e1688ce"),
  },
  {
    name: "Mei Lin",
    quote:
      "The community alone was worth it — study groups, hackathons, and a network that keeps helping me grow.",
    outcome: "Now working as an NLP Engineer",
    initials: "ML",
    photo: unsplashFace("photo-1524504388940-b1c1722653e1"),
  },
  {
    name: "Daniel Osei",
    quote:
      "Clear roadmap, expert mentors, and real feedback. I built a portfolio that got me noticed immediately.",
    outcome: "Now working as a Computer Vision Engineer",
    initials: "DO",
    photo: unsplashFace("photo-1522075469751-3a6694fb2f61"),
  },
];
