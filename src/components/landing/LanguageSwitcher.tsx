import { LANGS, useI18n } from "@/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCapture, usePostHogLogger } from "@/lib/analytics";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  const capture = useCapture();
  const log = usePostHogLogger();
  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center rounded-full border border-border bg-card p-0.5 text-xs font-bold">
      {LANGS.map((l) => (
        <Button variant="ghost" size="sm"
          key={l}
          onClick={() => {
            if (l !== lang) {
              capture("language_changed", { from_language: lang, to_language: l });
              log.info("language switched", { from_language: lang, to_language: l });
            }
            setLang(l);
          }}
          aria-pressed={lang === l}
          className={cn("h-7 rounded-full px-2.5 py-1 text-xs uppercase transition-colors", lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
        >
          {l}
        </Button>
      ))}
    </div>
  );
}
