import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/landing/InfoPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy | Povesti pentru copii" },
      { name: "description", content: "Read how Povesti pentru copii uses your child’s information to personalize their stories." },
      { property: "og:title", content: "Privacy | Povesti pentru copii" },
      { property: "og:description", content: "Read how Povesti pentru copii uses your child’s information to personalize their stories." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <InfoPage page="privacy" />,
});
