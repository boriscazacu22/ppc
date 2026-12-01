import { BookOpen, Sparkle } from "lucide-react";

export function Brand() {
  return (
    <span className="flex items-center gap-2.5 text-foreground">
      {/* <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-secondary text-primary">
        <BookOpen className="h-6 w-6" strokeWidth={1.75} aria-hidden />
        <Sparkle className="absolute -right-1 -top-1 h-3.5 w-3.5 fill-gold text-primary" strokeWidth={1.5} aria-hidden />
      </span> */}
      <span className="flex flex-col">
        <span className="font-display text-3xl font-semibold leading-none">ppc<span className="text-primary">.</span></span>
        <span className="mt-1 text-[11px] font-bold leading-tight">Povesti pentru copii</span>
      </span>
    </span>
  );
}