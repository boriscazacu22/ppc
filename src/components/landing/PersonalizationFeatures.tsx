import { ContactRound, Smile, Heart, Compass, Palette, BookOpen } from "lucide-react";
import { IconBadge } from "./IconBadge";
import { useI18n } from "@/i18n";
import { Section, Heading } from "./Section";

const ICONS = [ContactRound, Smile, Heart, Compass, Palette, BookOpen];
const TONES = ["lilac", "rose", "mint", "gold", "lilac", "rose"] as const;
export function PersonalizationFeatures() {
  const { t } = useI18n();
  return (
    <Section className="bg-muted/60">
      <Heading>{t.features.title}</Heading>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.features.items.map((f, i) => {
          const Icon = ICONS[i] ?? Heart;
          return (
            <div key={f.t} className="rounded-lg border border-border bg-card p-7">
              <IconBadge icon={Icon} tone={TONES[i] ?? "lilac"} />
              <h3 className="mt-4 text-xl font-semibold text-foreground">{f.t}</h3>
              <p className="mt-2 text-foreground/75">{f.d}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
