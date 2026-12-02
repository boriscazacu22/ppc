import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/i18n";
import fox from "@/assets/story-fox.jpg";
import { Section, Heading } from "./Section";

export function StoryPreview() {
  const { t } = useI18n();
  const [page, setPage] = useState(0);
  const total = t.preview.pages.length;
  return (
    <Section id="preview" className="bg-night text-night-foreground">
      <Heading className="text-night-foreground">{t.preview.title}</Heading>
      <div className="mx-auto mt-14 grid max-w-5xl overflow-hidden rounded-[2rem] bg-card shadow-book md:grid-cols-2">
        <img src={fox} alt={t.preview.alt} loading="lazy" width={1024} height={1024} className="aspect-square h-full w-full object-cover" />
        <div className="flex flex-col p-8 text-card-foreground md:p-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">{t.preview.cover}</p>
          <h3 className="mt-3 text-xl font-semibold leading-snug md:text-2xl">{t.preview.bookTitle}</h3>
          <p className="mt-7 flex-1 font-display text-md leading-relaxed md:text-md" aria-live="polite" dangerouslySetInnerHTML={{ __html: t.preview.pages[page] || '' }} />
          <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
            <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} aria-label={t.preview.prev} className="rounded-full p-2 hover:bg-muted disabled:opacity-30"><ChevronLeft /></button>
            <span className="text-sm font-semibold text-muted-foreground">{t.preview.page} {page + 1} {t.preview.of} {total}</span>
            <button onClick={() => setPage((p) => Math.min(total - 1, p + 1))} disabled={page === total - 1} aria-label={t.preview.next} className="rounded-full p-2 hover:bg-muted disabled:opacity-30"><ChevronRight /></button>
          </div>
        </div>
      </div>
    </Section>
  );
}
