import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const tones = {
  lilac: "bg-secondary text-primary border-primary/15",
  rose: "bg-blush text-foreground border-foreground/10",
  mint: "bg-mint text-foreground border-foreground/10",
  gold: "bg-accent/40 text-foreground border-foreground/10",
};

export function IconBadge({ icon: Icon, tone = "lilac", compact = false }: { icon: LucideIcon; tone?: keyof typeof tones; compact?: boolean }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center rounded-xl border", compact ? "h-10 w-10" : "h-14 w-14", tones[tone])}>
      <Icon className={compact ? "h-5 w-5" : "h-7 w-7"} strokeWidth={1.75} aria-hidden />
    </span>
  );
}