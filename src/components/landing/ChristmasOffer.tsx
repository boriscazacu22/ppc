import { Snowflake, ExternalLink, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getChristmasInterestFormUrl } from "@/config/google-forms";
import { CHRISTMAS_OFFER, formatPrice } from "@/config/pricing";
import { useI18n } from "@/i18n";
import christmasAdventure from "@/assets/christmas-adventure.jpg";
import { useCapture } from "@/lib/analytics";

export function ChristmasOffer() {
  const { t } = useI18n();
  const capture = useCapture();
  const c = t.christmas;
  const formUrl = getChristmasInterestFormUrl();

  return (
    <section id="christmas" aria-labelledby="christmas-title" className="scroll-mt-20 bg-christmas px-5 py-16 text-christmas-foreground md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-2 text-sm font-bold text-christmas-accent">
          <Snowflake className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          {c.badge}
        </div>
        <h2 id="christmas-title" className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight md:text-5xl">{c.title}</h2>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <figure>
            <img src={christmasAdventure} alt={c.alt} width={1536} height={1024} loading="lazy" className="aspect-[3/2] w-full rounded-lg object-cover" />
          </figure>
          <div>
            <p className="leading-relaxed text-christmas-foreground/85">{c.description}</p>
            <ul className="mt-6 space-y-3">
              {c.features.map((feature) => <li key={feature} className="flex items-start gap-3 text-sm font-semibold"><Check className="mt-0.5 h-4 w-4 shrink-0 text-christmas-accent" aria-hidden />{feature}</li>)}
            </ul>
            {CHRISTMAS_OFFER.price !== null && <div className="mt-6 border-t border-christmas-foreground/20 pt-5"><p className="text-sm text-christmas-foreground/75">{c.priceLabel}</p><p className="mt-1 font-display text-4xl font-semibold text-christmas-accent">{formatPrice(CHRISTMAS_OFFER.price)}</p></div>}
            <div className="mt-7">
              {formUrl ? (
                <Button asChild className="h-auto min-h-14 w-full whitespace-normal rounded-lg bg-christmas-accent px-5 py-4 text-center font-bold text-christmas hover:bg-christmas-accent/90">
                  <a href={formUrl} onClick={() => capture("christmas_interest_form_clicked")} target="_blank" rel="noopener noreferrer" aria-describedby="christmas-form-status">
                    <ExternalLink aria-hidden />
                    {c.cta}
                  </a>
                </Button>
              ) : (
                <Button disabled aria-describedby="christmas-form-status" className="h-auto min-h-14 w-full whitespace-normal rounded-lg bg-christmas-accent px-5 py-4 text-center font-bold text-christmas disabled:opacity-70">
                  <ExternalLink aria-hidden />
                  {c.cta}
                </Button>
              )}
              <p id="christmas-form-status" className="mt-3 text-sm font-semibold text-christmas-accent" aria-live="polite">
                {formUrl ? c.opensNewTab : c.formPending}
              </p>
            </div>
            <p className="mt-6 border-t border-christmas-foreground/20 pt-5 text-sm leading-relaxed text-christmas-foreground/75">{c.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}