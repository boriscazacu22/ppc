import { Link } from "@tanstack/react-router";
import { UserRound, Map, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n";
import { Section, Heading } from "./Section";
import { IconBadge } from "./IconBadge";

const ICONS = [UserRound, Map, Sparkles];
const TONES = ["lilac", "rose", "mint"] as const;
export function HowItWorks() {
  const { t } = useI18n();
  return (
    <Section id="how">
      <Heading>{t.how.title}</Heading>
      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {t.how.steps.map((s, i) => {
          const Icon = ICONS[i] ?? Sparkles;
          return (
            <li key={s.t} className="relative rounded-lg border border-border bg-card p-8 shadow-soft">
              <IconBadge icon={Icon} tone={TONES[i] ?? "lilac"} />
              <p className="mt-6 text-sm font-bold uppercase text-primary">{t.how.step} {i + 1}</p>
              <h3 className="mt-2 text-2xl font-semibold text-foreground">{s.t}</h3>
              <p className="mt-3 text-muted-foreground">{s.d}</p>
            </li>
          );
        })}
      </ol>
      <div className="mt-12 text-center">
        <Link to="/create" className="inline-block rounded-full bg-primary px-8 py-3.5 font-bold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">{t.how.cta}</Link>
      </div>
    </Section>
  );
}
