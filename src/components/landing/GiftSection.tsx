import { Link } from "@tanstack/react-router";
import { Gift } from "lucide-react";
import { useI18n } from "@/i18n";
import dragon from "@/assets/scene-dragon.jpg";
import { Section } from "./Section";
import { useCapture } from "@/lib/analytics";
import { IconBadge } from "./IconBadge";

export function GiftSection() {
  const { t } = useI18n();
  const capture = useCapture();
  return (
    <Section className="bg-blush/50">
      <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <img src={dragon} alt="" loading="lazy" width={896} height={1024} className="mx-auto aspect-[4/5] w-full max-w-sm -rotate-2 rounded-3xl border-8 border-card object-cover shadow-book" />
        <div>
          <IconBadge icon={Gift} tone="rose" />
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground md:text-5xl">{t.gift.title}</h2>
          <p className="mt-5 text-lg text-foreground/80">{t.gift.p1}</p>
          <p className="mt-2 text-lg text-foreground/80">{t.gift.p2}</p>
          <p className="mt-6 text-sm font-bold uppercase tracking-wider text-primary">{t.gift.perfect}</p>
          <ul className="mt-3 flex flex-wrap gap-2">{t.gift.items.map((i) => <li key={i} className="rounded-full bg-card px-4 py-2 text-sm font-semibold text-foreground">{i}</li>)}</ul>
          <Link to="/create" onClick={() => capture("create_story_cta_clicked", { location: "gift" })} className="mt-8 inline-block rounded-full bg-primary px-8 py-3.5 font-bold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">{t.gift.cta}</Link>
        </div>
      </div>
    </Section>
  );
}
