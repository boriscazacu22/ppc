import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/landing/InfoPage";

export const Route = createFileRoute("/create")({
  head: () => ({
    meta: [
      { title: "Create Your Story | Povesti pentru copii" },
      { name: "description", content: "Create a personalized Povesti pentru copii adventure starring your child. Story creation is coming soon." },
      { property: "og:title", content: "Create | Povesti pentru copii" },
      { property: "og:description", content: "Create a personalized Povesti pentru copii adventure starring your child. Story creation is coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <InfoPage page="create" />,
});
