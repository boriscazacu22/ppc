import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/landing/InfoPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms | Povesti pentru copii" },
      { name: "description", content: "Review the terms for personalized Povesti pentru copii stories and upcoming story purchases." },
      { property: "og:title", content: "Terms | Povesti pentru copii" },
      { property: "og:description", content: "Review the terms for personalized Povesti pentru copii stories and upcoming story purchases." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <InfoPage page="terms" />,
});
