export type PricingTier = {
  name: string;
  price: string;
  suffix: string;
  description: string;
  featured?: boolean;
  inclusions: string[];
};

export const pricingTiers: PricingTier[] = [
  {
    name: "Self-Paced",
    price: "$149",
    suffix: "/program",
    description: "Learn on your own schedule with full access to course content.",
    inclusions: [
      "Full course library access",
      "Downloadable project resources",
      "Community forum access",
      "Certificate of completion",
    ],
  },
  {
    name: "Live Cohort",
    price: "$349",
    suffix: "/program",
    description: "Structured, mentor-led learning alongside a live cohort.",
    featured: true,
    inclusions: [
      "Everything in Self-Paced",
      "Live weekly instructor sessions",
      "Graded assignments & feedback",
      "Capstone project review",
      "Verified certificate",
    ],
  },
  {
    name: "Mentorship+",
    price: "$699",
    suffix: "/program",
    description: "Live cohort learning plus 1:1 mentorship and career support.",
    inclusions: [
      "Everything in Live Cohort",
      "Bi-weekly 1:1 mentor sessions",
      "Resume & portfolio review",
      "Mock interviews",
      "Job referral network access",
    ],
  },
];
