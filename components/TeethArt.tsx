const idx = Array.from({ length: 11 }, (_, k) => k - 5);

function Tooth({ x, y, w, h, r }: { x: number; y: number; w: number; h: number; r: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.36} fill="url(#tg)" stroke="#fff" strokeOpacity=".85" />
      <ellipse cx={-w * 0.15} cy={-h * 0.22} rx={w * 0.17} ry={h * 0.11} fill="#fff" opacity=".85" />
    </g>
  );
}

export default function TeethArt() {
  return (
    <svg viewBox="0 0 700 460" className="h-auto w-full [filter:drop-shadow(var(--tshadow))]" aria-hidden="true">
      <defs>
        <radialGradient id="tg" cx=".35" cy=".3" r=".9">
          <stop offset="0" style={{ stopColor: "var(--t1)" }} /><stop offset=".6" style={{ stopColor: "var(--t2)" }} /><stop offset="1" style={{ stopColor: "var(--t3)" }} />
        </radialGradient>
      </defs>
      <g transform="rotate(-8 350 230)">
        {idx.map((i) => <Tooth key={"l" + i} x={350 + i * 54} y={320 - i * i * 3} w={50 - Math.abs(i) * 1.4} h={60} r={i * 4.5} />)}
        {idx.map((i) => <Tooth key={"u" + i} x={350 + i * 60} y={150 + i * i * 3.2} w={58 - Math.abs(i) * 1.6} h={72} r={-i * 5} />)}
      </g>
    </svg>
  );
}
