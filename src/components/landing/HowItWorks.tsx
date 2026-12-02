import { Link } from "@tanstack/react-router";
import { UserRound, Map, Sparkles, ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted-foreground">{t.how.subtitle}</p>
      <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
        {t.how.steps.map((s, i) => {
          const Icon = ICONS[i] ?? Sparkles;
          return (
            <li key={s.t} className="relative rounded-lg border border-border bg-card shadow-soft">
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <IconBadge icon={Icon} tone={TONES[i] ?? "lilac"} compact />
                  <p className="text-sm font-bold uppercase text-primary">{t.how.step} {i + 1}</p>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-foreground">{s.t}</h3>
                <p className="mt-3 text-muted-foreground">{s.d}</p>
              </div>
              {i < t.how.steps.length - 1 && (
                <span aria-hidden className="absolute -bottom-8 left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center text-primary md:-right-5 md:bottom-auto md:left-auto md:top-1/2 md:translate-x-0 md:-translate-y-1/2">
                  <ArrowDown className="h-6 w-6 md:hidden" />
                  <ArrowRight className="hidden h-6 w-6 md:block" />
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-12 text-center">
        <Button asChild className="h-auto rounded-full px-8 py-3.5 font-bold shadow-soft"><Link to="/create">{t.how.cta}</Link></Button>
      </div>
    </Section>
  );
}
