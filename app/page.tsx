import ResponsiveHeroBanner from "@/components/ui/responsive-hero-banner";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { AboutCluster } from "@/components/sections/AboutCluster";
import { Statistics } from "@/components/sections/Statistics";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { DevelopmentServices } from "@/components/sections/DevelopmentServices";
import { WhyPartnerWithUs } from "@/components/sections/WhyPartnerWithUs";
import { FeaturedPrograms } from "@/components/sections/FeaturedPrograms";
import { UpcomingWorkshops } from "@/components/sections/UpcomingWorkshops";
import { LearningPath } from "@/components/sections/LearningPath";
import { WhyLearnWithUs } from "@/components/sections/WhyLearnWithUs";
import { LearningExperience } from "@/components/sections/LearningExperience";
import { StudentProjects } from "@/components/sections/StudentProjects";
import { SuccessStories } from "@/components/sections/SuccessStories";
import { MeetOurTrainers } from "@/components/sections/MeetOurTrainers";
import { Certificates } from "@/components/sections/Certificates";
import { Pricing } from "@/components/sections/Pricing";
import { Community } from "@/components/sections/Community";
import { FAQs } from "@/components/sections/FAQs";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { developmentContactHref } from "@/lib/data/development-services";

export default function Home() {
  return (
    <>
      <ResponsiveHeroBanner description="We teach applied AI — and we build it. Live, mentor-led training for students and professionals, plus production AI systems delivered for clients." />
      <TrustedBy />
      <AboutCluster />
      <Statistics />
      <ServicesShowcase />
      <DevelopmentServices />
      <WhyPartnerWithUs />
      <FeaturedPrograms />
      <UpcomingWorkshops />
      <LearningPath />
      <WhyLearnWithUs />
      <LearningExperience />
      <StudentProjects />
      <SuccessStories />
      <MeetOurTrainers />
      <Certificates />
      <Pricing />
      <Community />
      <FAQs />
      <FinalCTA
        subtitle="Join thousands of learners building real skills — or bring us the AI system your team needs built."
        secondaryLabel="Start a Project"
        secondaryHref={developmentContactHref}
      />
    </>
  );
}
