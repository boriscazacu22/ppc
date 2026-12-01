import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/landing/InfoPage";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log In | Povesti pentru copii" },
      { name: "description", content: "Sign in to your Povesti pentru copii account to revisit your child’s personalized stories when accounts open." },
      { property: "og:title", content: "Login | Povesti pentru copii" },
      { property: "og:description", content: "Sign in to your Povesti pentru copii account to revisit your child’s personalized stories when accounts open." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <InfoPage page="login" />,
});
