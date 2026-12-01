import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return <section id={id} className={cn("relative scroll-mt-20 px-5 py-20 md:py-28", className)}><div className="mx-auto max-w-6xl">{children}</div></section>;
}
export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("mx-auto max-w-3xl text-balance text-center font-display text-3xl font-semibold leading-tight text-foreground md:text-5xl", className)}>{children}</h2>;
}
