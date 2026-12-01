import { Sparkle } from "lucide-react";
const POS = [
  { top: "8%", left: "6%", d: "0s", s: 14 }, { top: "18%", left: "88%", d: "1s", s: 18 },
  { top: "62%", left: "3%", d: "2s", s: 12 }, { top: "80%", left: "92%", d: ".5s", s: 16 },
  { top: "40%", left: "50%", d: "1.5s", s: 10 },
];
export function Stars() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {POS.map((p, i) => (
        <Sparkle key={i} className="animate-twinkle absolute fill-gold text-gold" style={{ top: p.top, left: p.left, animationDelay: p.d, width: p.s, height: p.s }} />
      ))}
    </div>
  );
}
