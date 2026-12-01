import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { EmotionalHook } from "@/components/landing/EmotionalHook";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PersonalizationFeatures } from "@/components/landing/PersonalizationFeatures";
import { StoryGoals } from "@/components/landing/StoryGoals";
import { StoryPreview } from "@/components/landing/StoryPreview";
import { AudioSection } from "@/components/landing/AudioSection";
import { GiftSection } from "@/components/landing/GiftSection";
import { Benefits } from "@/components/landing/Benefits";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQAccordion } from "@/components/landing/FAQAccordion";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { ChristmasOffer } from "@/components/landing/ChristmasOffer";

const TITLE = "Povesti pentru copii | Personalized Children's Stories";
const DESC = "Create magical personalized children's stories featuring your child's name, personality, and favorite things. Beautiful illustrations, audio narration, and unforgettable adventures.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ChristmasOffer />
        <EmotionalHook />
        <HowItWorks />
        <PersonalizationFeatures />
        <StoryGoals />
        <StoryPreview />
        <AudioSection />
        <GiftSection />
        <Benefits />
        <PricingSection />
        <FAQAccordion />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
