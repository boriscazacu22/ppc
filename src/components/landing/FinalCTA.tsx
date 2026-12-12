import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import moon from "@/assets/bedtime-moon.jpg";
import { useCapture } from "@/lib/analytics";

export function FinalCTA() {
  const { t } = useI18n();
  const capture = useCapture();
  return (
    <section className="relative overflow-hidden bg-night px-5 py-24 text-night-foreground md:py-32">
      <img src={moon} alt={t.final.alt} loading="lazy" width={1280} height={896} className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-linear-to-t from-night via-night/60 to-night/20" aria-hidden />
      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="text-balance font-display text-4xl font-semibold leading-tight md:text-5xl">{t.final.title}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg opacity-90">{t.final.body}</p>
        <Link to="/create" onClick={() => capture("create_story_cta_clicked", { location: "final_cta" })} className="mt-10 inline-block rounded-full bg-gold px-9 py-4 font-bold text-accent-foreground shadow-book transition-transform hover:-translate-y-0.5">{t.final.cta}</Link>
        <p className="mt-5 font-display italic opacity-80">{t.final.small}</p>
      </div>
    </section>
  );
}
