import { useI18n } from "@/i18n";
import dragon from "@/assets/scene-dragon.jpg";
import space from "@/assets/scene-space.jpg";
import fox from "@/assets/story-fox.jpg";
import { Section, Heading } from "./Section";

const IMGS = [dragon, space, fox];
export function EmotionalHook() {
  const { t } = useI18n();
  return (
    <Section id="why" className="bg-secondary/40">
      <Heading>{t.hook.title}</Heading>
      <div className="mx-auto mt-6 max-w-2xl space-y-3 text-center text-lg text-muted-foreground">
        <p>{t.hook.p1}</p><p>{t.hook.p2}</p>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {t.hook.scenes.map((s, i) => (
          <figure key={s} className={`overflow-hidden rounded-3xl bg-card p-3 shadow-soft ${i === 1 ? "md:-translate-y-6" : ""}`}>
            <img src={IMGS[i]} alt={s} loading="lazy" width={896} height={1024} className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <figcaption className="px-2 pb-1 pt-3 text-center font-display italic text-foreground">{s}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
