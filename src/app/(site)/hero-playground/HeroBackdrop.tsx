import { useId } from "react";
import type { CSSProperties } from "react";
import HeroPattern from "@/components/HeroPattern";
import b from "./HeroBackdrop.module.css";

/* Hero backgrounds, in the spirit of desktop wallpapers: one soft, full-bleed scene, drawn in SVG and CSS. The scene sits
   behind the hero content (z-index -1, so its parent must isolate itself), keeps its colour away from the copy and
   gathers around the hero visual, which the hero names with `focus` ("bottom" keeps it under centred copy). A dark
   hero passes tone="dark" and gets the night version of the same scene. Used by the hero playground. */

export type BgKey = "bloom" | "ribbons" | "aurora" | "sunrise" | "glow" | "contours" | "panes" | "dunes" | "lines" | "flat";
export type BgFocus = "center" | "right" | "left" | "bottom";
export type BgTone = "light" | "dark";

/* ─── Scenes ──────────────────────────────────────────────────────────────────────────────────────────────────── */

function petal(length: number, width: number) {
  const w = width / 2;
  return `M0 0C${w * 1.8} ${-length * 0.22} ${w * 1.44} ${-length * 0.78} 0 ${-length}C${-w * 1.44} ${-length * 0.78} ${-w * 1.8} ${-length * 0.22} 0 0Z`;
}
const petals = [
  { angle: -10, length: 900, width: 240 }, { angle: 10, length: 900, width: 240 },
  { angle: -30, length: 880, width: 260 }, { angle: 30, length: 880, width: 260 },
  { angle: -50, length: 840, width: 260 }, { angle: 50, length: 840, width: 260 },
  { angle: -70, length: 780, width: 240 }, { angle: 70, length: 780, width: 240 },
];

function Bloom() {
  const id = useId();
  return <svg className={`${b.art} ${b.bloomArt}`} viewBox="0 0 1400 760" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}p`} x1="0.5" y1="1" x2="0.5" y2="0">
        <stop offset="0" style={{ stopColor: "var(--c1)", stopOpacity: 0.95 }} />
        <stop offset="0.55" style={{ stopColor: "var(--c2)", stopOpacity: 0.7 }} />
        <stop offset="1" style={{ stopColor: "var(--c3)", stopOpacity: 0.15 }} />
      </linearGradient>
      <radialGradient id={`${id}g`} cx="0.5" cy="1" r="0.6">
        <stop offset="0" style={{ stopColor: "var(--c2)", stopOpacity: 0.7 }} />
        <stop offset="1" style={{ stopColor: "var(--c2)", stopOpacity: 0 }} />
      </radialGradient>
    </defs>
    <ellipse cx="700" cy="800" rx="760" ry="420" fill={`url(#${id}g)`} />
    <g transform="translate(700 820)">
      {petals.map((p) => <path key={p.angle} className={b.petal} d={petal(p.length, p.width)} transform={`rotate(${p.angle})`} fill={`url(#${id}p)`} />)}
    </g>
  </svg>;
}

const ribbonPaths = [
  { d: "M-120 830C300 780 520 540 860 500S1400 320 1720 130", width: 150 },
  { d: "M-120 930C360 880 640 660 960 620S1440 470 1720 320", width: 110 },
  { d: "M160 1000C600 920 820 780 1120 720S1520 590 1720 540", width: 80 },
];

function Ribbons() {
  const id = useId();
  return <svg className={`${b.art} ${b.ribbonArt}`} viewBox="0 0 1600 900" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}r`} x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" style={{ stopColor: "var(--c1)" }} />
        <stop offset="0.5" style={{ stopColor: "var(--c2)" }} />
        <stop offset="1" style={{ stopColor: "var(--c3)" }} />
      </linearGradient>
    </defs>
    {ribbonPaths.map((r) => <g key={r.d} fill="none" strokeLinecap="round">
      <path d={r.d} stroke={`url(#${id}r)`} strokeWidth={r.width} opacity="0.42" />
      <path d={r.d} stroke={`url(#${id}r)`} strokeWidth={r.width * 0.55} opacity="0.4" />
      <path className={b.sheen} d={r.d} strokeWidth="1.6" />
    </g>)}
  </svg>;
}

function Aurora() {
  return <div className={`${b.art} ${b.auroraArt}`} aria-hidden="true">
    {[0, 1, 2, 3].map((i) => <span key={i} className={b.curtain} style={{ "--i": i } as CSSProperties} />)}
    <span className={b.streaks} />
  </div>;
}

function Sunrise() {
  const id = useId();
  return <svg className={`${b.art} ${b.sunArt}`} viewBox="0 0 1500 700" aria-hidden="true">
    <defs>
      <radialGradient id={`${id}h`} cx="0.5" cy="1" r="0.75">
        <stop offset="0" style={{ stopColor: "var(--c1)", stopOpacity: 0.9 }} />
        <stop offset="0.5" style={{ stopColor: "var(--c2)", stopOpacity: 0.45 }} />
        <stop offset="1" style={{ stopColor: "var(--c3)", stopOpacity: 0 }} />
      </radialGradient>
      <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: "var(--c4)" }} />
        <stop offset="1" style={{ stopColor: "var(--c5)" }} />
      </linearGradient>
    </defs>
    <ellipse cx="750" cy="760" rx="900" ry="560" fill={`url(#${id}h)`} />
    {[300, 380, 470, 570, 680, 800].map((r, i) => <circle key={r} className={b.ring} cx="750" cy="860" r={r} style={{ opacity: 0.5 - i * 0.07 }} />)}
    <circle cx="750" cy="860" r="250" fill={`url(#${id}s)`} />
  </svg>;
}

function Glow() {
  return <div className={`${b.art} ${b.glowArt}`} aria-hidden="true">
    {[0, 1, 2, 3].map((i) => <span key={i} className={b.orb} />)}
  </div>;
}

// Contour rings: one irregular blob, drawn at 18 scales with a slow twist, the way survey lines bunch around a hill.
function contour(scale: number, twist: number) {
  const points: string[] = [];
  for (let step = 0; step <= 120; step += 1) {
    const t = (step / 120) * Math.PI * 2;
    const r = 470 * scale * (1 + 0.09 * Math.sin(3 * t + twist) + 0.05 * Math.cos(5 * t - twist * 1.6) + 0.035 * Math.sin(2 * t + 1.2));
    points.push(`${(500 + r * Math.cos(t)).toFixed(1)} ${(500 + r * Math.sin(t) * 0.82).toFixed(1)}`);
  }
  return `M${points.join("L")}Z`;
}
const contours = Array.from({ length: 18 }, (_, i) => ({ d: contour(0.1 + i * 0.053, i * 0.11), major: i % 4 === 3 }));

function Contours() {
  // The field is the whole panel, so on phones it can hide every ring above the map, whatever the rings' size.
  return <div className={b.contourField}>
    <svg className={`${b.art} ${b.contourArt}`} viewBox="0 0 1000 1000" aria-hidden="true">
      {contours.map((c) => <path key={c.d} className={c.major ? b.contourMajor : b.contour} d={c.d} />)}
    </svg>
  </div>;
}

// Sunlight through three arched windows, falling across the wall: each patch of light is the window shape, slanted
// and softened, with the shadow of its frame crossing it. The windows themselves sit off the top edge, out of view.
const panes = [0, 250, 500];
function arch(x: number, y: number, w: number, h: number) {
  const r = w / 2;
  return `M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h}Z`;
}

function Panes() {
  const id = useId();
  return <svg className={`${b.art} ${b.paneArt}`} viewBox="0 0 900 900" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: "var(--c1)", stopOpacity: 0.95 }} />
        <stop offset="1" style={{ stopColor: "var(--c1)", stopOpacity: 0.35 }} />
      </linearGradient>
      <filter id={`${id}f`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3" /></filter>
    </defs>
    <g transform="translate(300 150) skewX(-24)" filter={`url(#${id}f)`}>
      {panes.map((x) => <g key={x}>
        <path d={arch(x, 0, 190, 560)} fill={`url(#${id}l)`} />
        <path className={b.mullion} d={`M${x + 95} 0V560M${x} 300H${x + 190}`} />
      </g>)}
    </g>
  </svg>;
}

function Dunes() {
  const id = useId();
  const layers = [
    "M0 190C250 110 500 130 760 180S1200 140 1400 100V400H0Z",
    "M0 250C300 190 560 240 820 220S1250 180 1400 210V400H0Z",
    "M0 310C260 270 520 290 800 290S1220 260 1400 290V400H0Z",
    "M0 360C300 340 600 372 900 356S1250 340 1400 350V400H0Z",
  ];
  return <svg className={`${b.art} ${b.duneArt}`} viewBox="0 0 1400 400" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      {layers.map((_, i) => <linearGradient key={i} id={`${id}${i}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: `var(--d${i})` }} />
        <stop offset="1" style={{ stopColor: `var(--d${i})`, stopOpacity: 0.55 }} />
      </linearGradient>)}
    </defs>
    {layers.map((d, i) => <path key={d} d={d} fill={`url(#${id}${i})`} />)}
  </svg>;
}

const scenes: Record<Exclude<BgKey, "flat" | "lines">, () => React.JSX.Element> = {
  bloom: Bloom, ribbons: Ribbons, aurora: Aurora, sunrise: Sunrise, glow: Glow, contours: Contours, panes: Panes, dunes: Dunes,
};

export default function HeroBackdrop({ kind, tone = "light", focus = "center", className = "" }: { kind: BgKey; tone?: BgTone; focus?: BgFocus; className?: string }) {
  if (kind === "flat") return null;
  const Scene = kind === "lines" ? null : scenes[kind];
  return <div className={`${b.backdrop} ${b[kind]} ${className}`} data-tone={tone} data-focus={focus} aria-hidden="true">
    {Scene ? <Scene /> : <HeroPattern anchor="bottom" />}
  </div>;
}
