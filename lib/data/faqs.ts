export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "What are the program fees and payment options?",
    answer:
      "Fees vary by program and are listed on each program card. We offer full payment and installment plans at checkout.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes — you can request a full refund within 7 days of enrollment if you've completed less than 20% of the program.",
  },
  {
    question: "Will I receive a certificate?",
    answer:
      "Every completed program includes a verifiable, industry-recognized certificate you can share on LinkedIn.",
  },
  {
    question: "Are live sessions recorded?",
    answer:
      "Yes, all live sessions are recorded and added to your lifetime-access library within 24 hours.",
  },
  {
    question: "What prerequisites do I need?",
    answer:
      "Most beginner programs require no prior experience. Intermediate and advanced programs list specific prerequisites on their program page.",
  },
  {
    question: "Do you provide placement support?",
    answer:
      "Yes — every program includes resume reviews, mock interviews, and access to our hiring-partner network.",
  },
];
