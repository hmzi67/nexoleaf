import type { Metadata } from "next";
import { ConsultancyHero } from "@/components/sections/consultancy/ConsultancyHero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { AboutSection } from "@/components/sections/consultancy/AboutSection";
import { EducationSection } from "@/components/sections/consultancy/EducationSection";
import { ServicesGrid } from "@/components/sections/consultancy/ServicesGrid";
import { TestimonialSection } from "@/components/sections/consultancy/TestimonialSection";
import { CaseStudies } from "@/components/sections/consultancy/CaseStudies";
import { StatsBanner } from "@/components/sections/consultancy/StatsBanner";
import { InsightsPreview } from "@/components/sections/consultancy/InsightsPreview";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { consultancyClients, consultant } from "@/lib/data/consultancy";

export const metadata: Metadata = {
  title: "Dr. Hammad Majeed — AI & Data Advisory | Nexoleaf",
  description:
    "Strategic AI, machine learning, and data advisory from Dr. Hammad Majeed — Associate Professor at NUCES and HEC Approved PhD Supervisor.",
};

export default function ConsultancyPage() {
  return (
    <>
      <ConsultancyHero />
      <TrustedBy title="Trusted By Academic & Industry Partners" items={consultancyClients} />
      <AboutSection />
      <EducationSection />
      <ServicesGrid />
      <TestimonialSection />
      <CaseStudies />
      <StatsBanner />
      <InsightsPreview />
      <FinalCTA
        title="Let's Discuss Your Next AI or Research Initiative"
        subtitle="Reach out to arrange a consultation — by email or phone — and see how Ph.D.-level technical advisory can move your project forward."
        primaryLabel="Email Dr. Majeed"
        primaryHref={consultant.emailHref}
        secondaryLabel={`Call ${consultant.phone}`}
        secondaryHref={consultant.phoneHref}
      />
    </>
  );
}
