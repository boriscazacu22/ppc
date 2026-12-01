import { Link } from "@tanstack/react-router";
import { Brand } from "./Brand";
import { useI18n } from "@/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border bg-background px-5 py-12">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.5fr_1fr]">
        <div>
          <Link to="/" className="inline-flex"><Brand /></Link>
          <p className="mt-3 max-w-sm text-muted-foreground">{t.footer.desc}</p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm font-semibold text-muted-foreground">
          <li><a href="/#how" className="hover:text-primary">{t.nav.how}</a></li>
          <li><Link to="/create" className="hover:text-primary">{t.footer.create}</Link></li>
          <li><a href="/#faq" className="hover:text-primary">{t.nav.faq}</a></li>
          <li><Link to="/privacy" className="hover:text-primary">{t.footer.privacy}</Link></li>
          <li><Link to="/terms" className="hover:text-primary">{t.footer.terms}</Link></li>
        </ul>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-sm text-muted-foreground">© 2026 Povesti pentru copii. {t.footer.rights}</p>
    </footer>
  );
}
