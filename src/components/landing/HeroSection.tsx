import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import hero from "@/assets/hero-forest.jpg";
import { useCapture } from "@/lib/analytics";
import { Stars } from "./Stars";

export function HeroSection() {
  const { t } = useI18n();
  const capture = useCapture();
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-12 md:pt-20">
      <div aria-hidden className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-secondary/70 blur-3xl" />
      <div aria-hidden className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-blush/60 blur-3xl" />
      <Stars />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="mb-5 inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-bold text-primary">{t.hero.eyebrow}</p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] text-foreground md:text-6xl">
            {t.hero.title1}<br />{t.hero.title2}<br /><em className="text-primary">{t.hero.title3}</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{t.hero.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/create" onClick={() => capture("create_story_cta_clicked", { location: "hero" })} className="rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">{t.hero.cta}</Link>
            <a href="#how" className="rounded-full border-2 border-foreground/15 px-7 py-3.5 font-bold text-foreground transition-colors hover:border-primary hover:text-primary">{t.hero.secondary}</a>
          </div>
          <p className="mt-5 text-sm font-semibold text-muted-foreground">{t.hero.trust}</p>
        </div>
        <div className="relative">
          <div className="animate-float relative rotate-1 overflow-hidden rounded-[2rem] border-8 border-card shadow-book">
            <img src={hero} alt={t.hero.alt} width={1280} height={1024} fetchPriority="high" className="h-auto w-full" />
          </div>
          <div className="absolute -bottom-6 -left-4 -rotate-3 rounded-2xl bg-night px-5 py-4 text-night-foreground shadow-book md:-left-10">
            <p className="font-display text-lg italic">{t.hero.bookTitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
