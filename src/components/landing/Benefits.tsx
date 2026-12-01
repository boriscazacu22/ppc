import { HeartHandshake, Lightbulb, BookOpen, UsersRound, Smile, Bookmark } from "lucide-react";
import { useI18n } from "@/i18n";
import { Section, Heading } from "./Section";
import { IconBadge } from "./IconBadge";

const ICONS = [HeartHandshake, Lightbulb, BookOpen, UsersRound, Smile, Bookmark];

export function Benefits() {
  const { t } = useI18n();
  return (
    <Section>
      <Heading>{t.benefits.title}</Heading>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.benefits.items.map((b, i) => (
          <li key={b} className="flex items-center gap-4 border-b border-border py-5 font-semibold text-foreground">
            <IconBadge icon={ICONS[i] ?? BookOpen} tone={i % 2 === 0 ? "mint" : "rose"} compact />{b}
          </li>
        ))}
      </ul>
    </Section>
  );
}
