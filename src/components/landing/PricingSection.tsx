import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { PLANS, FIRST_OFFER, formatPrice } from "@/config/pricing";
import { cn } from "@/lib/utils";
import { useCapture } from "@/lib/analytics";
import { Section, Heading } from "./Section";

export function PricingSection() {
  const { t } = useI18n();
  const capture = useCapture();
  return (
    <Section id="pricing" className="bg-secondary/40">
      <Heading>{t.pricing.title}</Heading>
      <p className="mt-4 text-center text-muted-foreground">{t.pricing.subtitle}</p>
      {FIRST_OFFER.enabled && <article className="relative mt-12 overflow-hidden rounded-3xl border border-gold/60 bg-card p-6 shadow-soft sm:p-8 lg:p-10" aria-labelledby="first-offer-title">
        <Star className="pointer-events-none absolute right-5 top-5 h-7 w-7 rotate-12 text-gold" aria-hidden />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <div>
            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-gold/30 px-3 py-1.5 text-xs font-bold uppercase text-accent-foreground"><Sparkles className="h-4 w-4 shrink-0" aria-hidden />{t.offer.badge}</span>
            <h3 id="first-offer-title" className="mt-5 text-3xl font-semibold text-foreground sm:text-4xl">{t.offer.title}</h3>
            <p className="mt-4 font-bold text-primary">{t.offer.lead}</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t.offer.body}</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t.offer.closing}</p>
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <del aria-label={t.offer.was} className="text-xl text-muted-foreground">{formatPrice(FIRST_OFFER.originalPrice)}</del>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span aria-label={t.offer.now} className="whitespace-nowrap font-display text-4xl font-semibold text-foreground sm:text-5xl">{formatPrice(FIRST_OFFER.price)}</span>
            </div>
            <ul className="mt-6 space-y-2.5">
              {t.offer.features.map((f) => <li key={f} className="flex gap-2.5 text-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />{f}</li>)}
            </ul>
            <Button asChild className="mt-7 h-auto min-h-12 whitespace-normal rounded-full px-6 py-3 text-center font-bold transition-transform hover:-translate-y-0.5">
              <Link to="/create" onClick={() => capture("create_story_cta_clicked", { location: "pricing_offer" })}><BookOpen aria-hidden />{t.offer.cta}</Link>
            </Button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">{t.offer.note}</p>
          </div>
        </div>
      </article>}
      <h3 className="mt-12 text-center text-xl font-semibold text-foreground">{t.pricing.plansTitle}</h3>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {PLANS.map((p) => {
          const copy = t.plans[p.id];
          return (
            <div key={p.id} className={cn("relative flex min-w-0 flex-col rounded-3xl bg-card p-8 shadow-soft", p.highlighted && "ring-2 ring-primary md:-translate-y-3")}>
              {p.highlighted && <span className="absolute -top-3 left-8 max-w-[calc(100%-4rem)] rounded-full bg-gold px-3 py-1 text-xs font-bold text-accent-foreground">{t.pricing.popular}</span>}
              <h3 className="text-2xl font-semibold text-foreground">{copy.name}</h3>
              <p className="mt-4"><span className="whitespace-nowrap font-display text-4xl font-semibold text-foreground">{formatPrice(p.price)}</span> <span className="text-sm text-muted-foreground">{t.pricing.perStory}</span></p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {copy.features.map((f) => <li key={f} className="flex gap-2.5 text-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />{f}</li>)}
              </ul>
              <Button asChild variant={p.highlighted ? "default" : "secondary"} className="mt-8 h-auto min-h-12 whitespace-normal rounded-full px-6 py-3 text-center font-bold transition-transform hover:-translate-y-0.5">
                <Link to="/create" onClick={() => capture("create_story_cta_clicked", { location: "pricing_plan", plan_id: p.id })}>{copy.cta}</Link>
              </Button>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
