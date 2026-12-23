type Variant = "waves" | "arcs" | "diagonal" | "grid";

const grid = [...Array(4)].map((_, i) => `M${200 + i * 340} -20 V820`);
const PATHS: Record<Variant, string[]> = {
  waves: [
    "M-60 600 C 200 460, 420 760, 720 600 S 1200 370, 1500 510",
    "M-60 700 C 260 570, 480 810, 800 690 S 1230 490, 1500 620",
  ],
  arcs: [
    "M-120 820 A 760 760 0 0 1 640 60",
    "M1560 -20 A 560 560 0 0 0 1000 540",
  ],
  diagonal: [...Array(3)].map((_, i) => `M${100 + i * 520} 840 L ${740 + i * 520} -40`),
  grid,
};

/** Декоративні лінії фону. Малюються й рухаються разом зі скролом (GSAP, див. GsapFx). Колір задається через text-*. */
export default function BgLines({ variant = "waves", flip = false, className = "text-tide/25" }: { variant?: Variant; flip?: boolean; className?: string }) {
  return (
    <svg data-bglines aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" fill="none"
      className={`pointer-events-none absolute left-0 top-[-8%] h-[116%] w-full ${className}`}>
      <g transform={flip ? "translate(1440 0) scale(-1 1)" : undefined}>
        {PATHS[variant].map((d, i) => (
          <path key={i} data-bgline d={d} pathLength={1} stroke="currentColor" strokeWidth={1} strokeLinecap="round" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
        ))}
      </g>
    </svg>
  );
}
