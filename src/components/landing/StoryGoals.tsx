import { ShieldCheck, UsersRound, HeartHandshake, Smile, Mountain, Compass, HandHeart, School } from "lucide-react";
import { useI18n } from "@/i18n";
import { Section, Heading } from "./Section";
import { IconBadge } from "./IconBadge";

const ICONS = [ShieldCheck, UsersRound, HeartHandshake, Smile, Mountain, Compass, HandHeart, School];

export function StoryGoals() {
  const { t } = useI18n();
  return (
    <Section>
      <Heading>{t.goals.title}</Heading>
      <div className="mx-auto mt-6 max-w-2xl space-y-2 text-center text-lg text-muted-foreground"><p>{t.goals.p1}</p><p>{t.goals.p2}</p></div>
      <ul className="mx-auto mt-12 grid max-w-4xl gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.goals.items.map((g, i) => (
          <li key={g} className="flex items-center gap-3 font-semibold text-foreground">
            <IconBadge icon={ICONS[i] ?? HeartHandshake} tone={i % 2 === 0 ? "gold" : "mint"} compact /> {g}
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-10 max-w-xl text-center font-display text-xl italic text-primary">{t.goals.note}</p>
    </Section>
  );
}
