import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import type { Dict } from "@/i18n/en";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Stars } from "./Stars";

export function InfoPage({ page }: { page: keyof Omit<Dict["pages"], "back"> }) {
  const { t } = useI18n();
  const c = t.pages[page];
  return (
    <>
      <Navbar />
      <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-24">
        <Stars />
        <div className="relative max-w-xl text-center">
          <h1 className="font-display text-4xl font-semibold text-foreground md:text-5xl">{c.title}</h1>
          <p className="mt-5 text-lg text-muted-foreground">{c.body}</p>
          <Link to="/" className="mt-8 inline-block rounded-full bg-primary px-7 py-3 font-bold text-primary-foreground">{t.pages.back}</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
