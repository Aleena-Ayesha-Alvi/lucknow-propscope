import type { PropertyType } from "@/lib/types";

// Tints per zone, so the grid reads as a map of the city at a glance.
const ZONE_TINT: Record<string, [string, string]> = {
  Central: ["#172036", "#3B4A73"],
  East: ["#0F766E", "#2BA39A"],
  North: ["#3D3A8C", "#6C68C9"],
  South: ["#8A4B2A", "#C27A4F"],
  "South-East": ["#7A3E5C", "#B36A8D"],
  "South-West": ["#56622B", "#8C9A4E"],
  West: ["#2F5D8A", "#5B8CC0"],
};

function Glyph({ type }: { type: PropertyType }) {
  const s = { fill: "none", stroke: "rgba(255,255,255,.92)", strokeWidth: 2.2, strokeLinejoin: "round" as const };
  switch (type) {
    case "Apartment":
      return (
        <g {...s}>
          <rect x="38" y="30" width="44" height="58" rx="2" />
          {[40, 54, 68].map((y) => [46, 56, 66].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="7" />))}
          <path d="M55 88v-10h10v10" />
        </g>
      );
    case "Villa":
      return (
        <g {...s}>
          <path d="M28 60 60 36l32 24" />
          <path d="M34 56v32h52V56" />
          <path d="M50 88V70a10 10 0 0 1 20 0v18" />
          <path d="M22 88h76" />
        </g>
      );
    case "Plot":
      return (
        <g {...s}>
          <path d="M26 74 60 58l34 16-34 16z" />
          <path d="M60 58V36" />
          <path d="M60 36h16l-4 5 4 5H60" />
        </g>
      );
    default:
      return (
        <g {...s}>
          <path d="M32 58 60 38l28 20" />
          <path d="M38 54v34h44V54" />
          <rect x="52" y="68" width="16" height="20" />
          <rect x="44" y="60" width="8" height="8" />
          <rect x="68" y="60" width="8" height="8" />
        </g>
      );
  }
}

/** Cusped-arch frame, after the arched gateways of Lucknow's Nawabi architecture. */
export default function ArchThumb({ type, zone, label, height = 150 }: { type: PropertyType; zone: string; label?: string; height?: number }) {
  const [a, b] = ZONE_TINT[zone] ?? ZONE_TINT.Central;
  const id = `g-${zone.replace(/\W/g, "")}-${type.replace(/\W/g, "")}`;
  return (
    <div className="arch" style={{ height }}>
      <svg viewBox="0 0 120 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        </defs>
        <path
          d="M6 100V46c0-8 6-12 12-14 4-10 12-14 18-14 4-8 14-14 24-16 10 2 20 8 24 16 6 0 14 4 18 14 6 2 12 6 12 14v54z"
          fill={`url(#${id})`}
        />
        <Glyph type={type} />
      </svg>
      {label && <span className="arch-label">{label}</span>}
    </div>
  );
}
