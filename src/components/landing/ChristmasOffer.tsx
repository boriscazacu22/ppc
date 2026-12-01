import { BookOpen, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPhysicalBookFormUrl } from "@/config/google-forms";
import { useI18n } from "@/i18n";
import christmasBook from "@/assets/christmas-hardcover.jpg";

export function ChristmasOffer() {
  const { t } = useI18n();
  const c = t.christmas;
  const formUrl = getPhysicalBookFormUrl();

  return (
    <section id="christmas" aria-labelledby="christmas-title" className="scroll-mt-20 bg-christmas px-5 py-16 text-christmas-foreground md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-2 text-sm font-bold text-christmas-accent">
          <BookOpen className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          {c.badge}
        </div>
        <h2 id="christmas-title" className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight md:text-5xl">{c.title}</h2>
        <p className="mt-5 inline-flex rounded-lg border border-christmas-accent/40 bg-christmas-foreground/5 px-4 py-3 text-sm font-semibold text-christmas-accent">{c.availability}</p>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <figure>
            <img src={christmasBook} alt={c.alt} width={1536} height={1024} loading="lazy" className="aspect-[3/2] w-full rounded-lg object-cover" />
            <figcaption className="mt-3 text-xs text-christmas-foreground/70">{c.concept}</figcaption>
          </figure>
          <div className="rounded-xl border border-christmas-foreground/20 bg-christmas-foreground/5 p-6 md:p-8">
            <p className="leading-relaxed text-christmas-foreground/85">{c.description}</p>
            <p className="mt-4 leading-relaxed text-christmas-foreground/85">{c.interest}</p>
            <div className="mt-7">
              {formUrl ? (
                <Button asChild className="h-auto min-h-14 w-full whitespace-normal rounded-lg bg-christmas-accent px-5 py-4 text-center font-bold text-christmas hover:bg-christmas-accent/90">
                  <a href={formUrl} target="_blank" rel="noopener noreferrer" aria-describedby="christmas-form-status">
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