import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { EmotionalHook } from "@/components/landing/EmotionalHook";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PersonalizationFeatures } from "@/components/landing/PersonalizationFeatures";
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
const DESC = "**Creează povești magice și personalizate pentru copii, în care fiecare copil devine eroul propriei aventuri!** Povești inspirate de numele, personalitatea și lucrurile preferate ale copilului, cu ilustrații fermecătoare, narațiune audio și aventuri de neuitat.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "keywords", content: "povesti pentru copii, povesti personalizate, carti personalizate, cadouri pentru copii, carti pentru copii, povesti audio" },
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
