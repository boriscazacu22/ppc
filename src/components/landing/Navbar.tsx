import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/i18n";
import { Brand } from "./Brand";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useCapture } from "@/lib/analytics";

export function Navbar() {
  const { t } = useI18n();
  const capture = useCapture();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#how", label: t.nav.how },
    { href: "#preview", label: t.nav.explore },
    { href: "#why", label: t.nav.why },
    { href: "#faq", label: t.nav.faq },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-display text-xl font-semibold text-foreground">
          <Brand />
        </Link>
        <ul className="hidden items-center gap-4 text-sm font-semibold text-muted-foreground lg:flex">
          {links.map((l) => (
            <li key={l.href}><a href={`/${l.href}`} className="transition-colors hover:text-primary">{l.label}</a></li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          {/* <Link to="/login" className="text-sm font-semibold text-foreground hover:text-primary">{t.nav.login}</Link> */}
          <Link to="/create" onClick={() => capture("create_story_cta_clicked", { location: "navbar_desktop" })} className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">{t.nav.cta}</Link>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <Button variant="ghost" size="icon" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-full p-2 text-foreground hover:bg-muted">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-border bg-background px-5 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}><a href={`/${l.href}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 font-semibold text-foreground hover:bg-muted">{l.label}</a></li>
            ))}
            {/* <li><Link to="/login" className="block rounded-lg px-3 py-2.5 font-semibold text-foreground hover:bg-muted">{t.nav.login}</Link></li> */}
          </ul>
          <Link to="/create" onClick={() => capture("create_story_cta_clicked", { location: "navbar_mobile" })} className="mt-3 block rounded-full bg-primary px-5 py-3 text-center font-bold text-primary-foreground">{t.nav.cta}</Link>
        </div>
      )}
    </header>
  );
}
