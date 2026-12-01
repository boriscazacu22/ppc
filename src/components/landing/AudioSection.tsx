import { Play, Headphones, UsersRound, Moon, Car, BookOpen } from "lucide-react";
import { useI18n } from "@/i18n";
import space from "@/assets/scene-space.jpg";
import { Section } from "./Section";
import { IconBadge } from "./IconBadge";

const ICONS = [Headphones, UsersRound, Moon, Car, BookOpen];

export function AudioSection() {
  const { t } = useI18n();
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold leading-tight text-foreground md:text-4xl">{t.audio.title}</h2>
          <p className="mt-5 text-lg text-muted-foreground">{t.audio.body}</p>
          <ul className="mt-6 space-y-3">
            {t.audio.items.map((item, i) => <li key={item} className="flex items-center gap-3 font-semibold text-foreground"><IconBadge icon={ICONS[i] ?? Headphones} compact />{item}</li>)}
          </ul>
        </div>
        <div className="relative">
          <img src={space} alt="" loading="lazy" width={896} height={1024} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-book" />
          <div aria-label={t.audio.sample} className="absolute inset-x-6 -bottom-8 flex items-center gap-4 rounded-2xl bg-card p-4 shadow-book">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Play className="h-5 w-5 fill-current" aria-hidden /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-foreground">{t.audio.nowPlaying}</p>
              <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-full w-2/5 rounded-full bg-primary" /></div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
