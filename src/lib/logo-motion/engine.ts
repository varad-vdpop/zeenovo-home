// Logo motion engine, ported from the "ZeeNovo logo motion" study (logo-animation.html).
// The mark is redrawn from a fitted spiral: a planet climbs it, drawing the line behind it, while a camera can pitch,
// turn the spiral about its axis or slide it along itself. Every intro ends on the finished logo.
import data from "./logo-data.json";

type Helix = { cx: number; R: number; y0: number; k: number; s: number; p0: number; p1: number };
const H = data.H as Helix;
const RES = data.RES as [number, number][];
const R0 = data.R0;

export const MARK_PATH = data.real;
export const WORD_PATH = data.word;
export type OptionKey = "twirl" | "wring2" | "wring" | "unfold" | "drift2" | "drift" | "line" | "cork" | "round" | "glide" | "settle" | "orbit" | "turn" | "ascent";
type Option = { key: OptionKey; label: string; title: string; text: string; recommended: boolean; badge?: string };
// The new direction from the "planetary spiral motion" diagram leads the list; the eight from the study follow.
export const OPTIONS: Option[] = [
  { key: "twirl", label: "Option N", badge: "Version 2 of Option M", recommended: false, title: "Straight path, both ends turn",
    text: "The straight line forms on the axis. Then the planets circle the axis, moving out from it, and their turning winds the line straight into the logo's spiral, one smooth curve that opens wider as they turn. The Planets turn buttons choose the directions: both right or both left (each turns a little over half a turn), or top left and bottom right, or top right and bottom left (about two turns each)." },
  { key: "wring2", label: "Option M", badge: "Version 2 of Option L", recommended: false, title: "Straight path, then two turns",
    text: "Option L with more turning. The straight line forms, and from about 80% of the way the whole line starts spinning round its axis while its two ends wring in opposite directions. The top planet circles the axis exactly twice as the curve winds in, so the spiral is clearly made by the turning, then they slow into their resting places." },
  { key: "wring", label: "Option L", badge: "Version 2 of Option K", recommended: false, title: "Straight path, then the turn",
    text: "Built on Option K, with a reason for the curve. The straight line forms, and from about 80% of the way the two planets at its ends start circling the axis in opposite directions, like wringing a ribbon. That turning is what winds the line into the spiral, and it carries the planets to their resting places." },
  { key: "unfold", label: "Option K", badge: "From the diagram", recommended: false, title: "Straight path, then the spiral",
    text: "Both planets start together in the middle and move apart along a straight, tilted line, like the sun's straight path in the diagram: one goes up, one goes down, drawing the line between them. Then the line bends and twists into the spiral as the planets settle into their resting places." },
  { key: "drift2", label: "Option J", badge: "Version 2 of Option I", recommended: false, title: "Around the moving sun, solid",
    text: "The next version of Option I. Both planets start together, at the bottom by default, or at the middle or top with the start buttons. They travel apart to their resting places, drawing the logo's solid line behind it, seen from above on a tilted axis. The axis then stands upright and the wordmark wipes in. No sun, no axis line, no dashes." },
  { key: "drift", label: "Option I", badge: "From the diagram", recommended: false, title: "Around the moving sun",
    text: "Drawn from the planetary spiral diagram. The sun travels in a straight line up a tilted axis and the planet circles it as it goes, so the planet's own path becomes the spiral, dashed like the diagram. The axis then stands upright, the dashes close into the logo's solid line, and the sun and its axis fade away." },
  ...(data.options as Option[]),
];

const TAU = Math.PI * 2, P0 = H.p0, P1 = H.p1, FM = (P0 + P1) / 2;
const TH0 = Math.asin(-H.s); // the logo's own viewing angle: 4.9 degrees above side-on
const N = RES.length - 1;
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const out3 = (t: number) => 1 - (1 - t) ** 3;
const out4 = (t: number) => 1 - (1 - t) ** 4;
// Steady speed with a soft start and stop: the planet keeps an even orbital pace.
const cruise = (t: number, r = 0.3) => { const v = 1 / (1 - r); return t < r ? v * t * t / (2 * r) : t > 1 - r ? 1 - v * (1 - t) ** 2 / (2 * r) : v * (t - r / 2); };

export type Pose = {
  d: number; th: number; head: number; planet: number; origin: number; alpha: number; persp: number; word: number;
  rho?: number; rise?: number; from?: number; glide?: number; tail?: number; weight?: number;
  // Option C only: the bottom planet holds its resting size, without the depth swell.
  fixedOrigin?: boolean;
  // Option I only: tilt of the whole drawing (radians), dashes on the line (0 solid, 1 fully dashed), and the sun with
  // its straight path (0 hidden, 1 shown).
  tilt?: number; dash?: number; sun?: number;
  // Option L only: how far the line has been wound into the spiral (0 straight, 1 the logo's spiral). See windAngle.
  wring?: number;
  // Option N only: how far the line has moved out from the axis (0 on it, 1 the logo).
  out?: number;
};

// Screen position of the point at angle f along the spiral, for a given camera and shape.
// The angle of point f around the axis before the camera turn. With `wring` below 1 the spiral is wound back toward
// its middle's angle: at 0 every point shares that angle, so the line is straight, and winding it up turns the two
// ends around the axis in opposite directions, which is what bends the line into the spiral.
const windAngle = (f: number, cam: Pose) => (cam.wring === undefined ? f : FM + (f - FM) * cam.wring);
function point(f: number, cam: Pose): [number, number] {
  const rho = cam.rho ?? 1, g = cam.glide ?? 0, fa = cam.from ?? FM;
  const a = Math.cos(cam.th) / Math.cos(TH0) * (cam.rise ?? 1), b = Math.sin(cam.th) * rho, w = clamp(Math.min(a, rho, cam.wring ?? 1));
  const u = clamp((f - P0) / (P1 - P0)) * N, i = Math.min(N - 1, Math.floor(u)), t = u - i;
  const rx = RES[i][0] + (RES[i + 1][0] - RES[i][0]) * t, ry = RES[i][1] + (RES[i + 1][1] - RES[i][1]) * t;
  const ang = windAngle(f, cam) + cam.d - g, q = cam.out ?? 1, r = H.R * q, wq = w * q; // on the axis, the fine shaping fades too
  return [H.cx + rho * r * Math.sin(ang) + rx * wq, H.y0 - H.k * fa - (f - fa - g) * H.k * a - b * r * Math.cos(ang) + ry * wq];
}
function traceD(f0: number, f1: number, cam: Pose) {
  const pos = (f: number) => (f - P0) / (P1 - P0) * N, a = pos(f0), b = pos(f1);
  const fs = [f0]; for (let i = Math.floor(a + 1e-9) + 1; i < b - 1e-9; i++) fs.push(P0 + (P1 - P0) * i / N); fs.push(f1);
  return fs.map((f, i) => { const p = point(f, cam); return (i ? "L" : "M") + p[0].toFixed(3) + " " + p[1].toFixed(3); }).join("");
}

const REST: Pose = { d: 0, th: TH0, head: P1, planet: 1, origin: 1, alpha: 1, persp: 0, word: 1 };
const WEIGHT = 1.985; // the logo's line weight
const DEPTH = 0.09; // how much a planet grows when it is nearest the viewer

export type Clip = { dur: number; at: (t: number) => Pose };

// Where Option J's two planets start: together at the bottom of the spiral, its middle or its top. From there the
// lower planet travels down and the upper one up, each to its resting place, drawing the solid line between them.
export type StartPoint = "bottom" | "middle" | "top";
export const START_POINTS: [StartPoint, string][] = [["bottom", "Bottom"], ["middle", "Middle"], ["top", "Top"]];

// Cubic-bezier timing, as in CSS: maps linear time 0..1 to progress. A y value above 1 overshoots and settles back.
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const x = (s: number) => ((ax * s + bx) * s + cx) * s, dx = (s: number) => (3 * ax * s + 2 * bx) * s + cx;
  return (t: number) => {
    if (t <= 0) return 0; if (t >= 1) return 1;
    let s = t;
    for (let i = 0; i < 8; i++) { const e = x(s) - t, d = dx(s); if (Math.abs(e) < 1e-6) break; if (Math.abs(d) < 1e-6) break; s -= e / d; }
    if (s < 0 || s > 1 || Math.abs(x(s) - t) > 1e-4) { let lo = 0, hi = 1; s = t; for (let i = 0; i < 30; i++) { if (x(s) < t) lo = s; else hi = s; s = (lo + hi) / 2; } }
    return ((ay * s + by) * s + cy) * s;
  };
}
export type EasingKey = "smooth" | "expressive" | "swift" | "gentle" | "spring";
export const EASINGS: { key: EasingKey; label: string; curve: [number, number, number, number] }[] = [
  { key: "smooth", label: "Smooth", curve: [0.45, 0, 0.2, 1] },       // quick start, long soft landing
  { key: "expressive", label: "Expressive", curve: [0.83, 0, 0.17, 1] }, // slow, fast, slow: the most dramatic middle
  { key: "swift", label: "Swift", curve: [0.16, 1, 0.3, 1] },          // moves at once, then a long settle (expo out)
  { key: "gentle", label: "Gentle", curve: [0.37, 0, 0.63, 1] },       // even and calm (sine in-out)
  { key: "spring", label: "Spring", curve: [0.34, 1.4, 0.64, 1] },     // overshoots its resting place a little, then settles
];
const easeFor = (key: EasingKey) => bezier(...EASINGS.find((e) => e.key === key)!.curve);
const smooth = (x: number) => { const c = clamp(x); return c * c * (3 - 2 * c); };
const part = (m: number, a: number, b: number) => (m - a) / (b - a); // a stage of the master progress, not clamped

// Option N: which way each planet circles the axis. "right" is the way the planets turn by default (top and bottom
// in opposite directions round the axis, which reads as both turning right); the other two send the two planets
// round the axis the same way, which reads as one turning left and the other right. "left" mirrors "right".
export type Spin = "right" | "left" | "topLeft" | "topRight";
export const SPINS: [Spin, string][] = [["right", "Both right"], ["left", "Both left"], ["topLeft", "Top left, bottom right"], ["topRight", "Top right, bottom left"]];
export type ClipSettings = { from: StartPoint; rotate: boolean; ease: EasingKey; spin?: Spin };
const startAngle = (from: StartPoint) => (from === "bottom" ? P0 : from === "top" ? P1 : FM);

// Every new animation runs on one master progress `m`, shaped by the chosen easing. Each stage is a slice of `m`, and
// the next stage starts before the last one ends, so the motion never stops between them. With `rotate` off, the
// tilted view from above is skipped and everything draws on the finished logo's own path.

// J. Both planets start together (bottom, middle or top) and travel apart to their resting places, drawing the solid
// line, while the tilted view rights itself.
export function driftFrom({ from, rotate, ease }: ClipSettings): Clip {
  const S = startAngle(from), E = easeFor(ease);
  return { dur: 2700, at(t) {
    const m = E(seg(t, 150, 2450)), e = rotate ? smooth(part(m, 0.35, 1)) : 1, appear = out3(seg(t, 0, 300));
    return { ...REST, tilt: 0.52 * (1 - e), th: 0.55 + (TH0 - 0.55) * e, tail: S - (S - P0) * m, head: S + (P1 - S) * m, persp: 1 - e,
      planet: appear, origin: appear, word: seg(t, 1700, 2650) };
  } };
}
const TWIST = 0; // how far the spiral turns as it opens (radians); 0 = the line simply bends out into the spiral
// K. The planets move apart along a straight line (orbit radius 0) on the tilted axis. At 80% of that, the line already
// starts to bend and twist open into the spiral, so the straight line flows straight into the curve.
export function unfoldFrom({ from, rotate, ease }: ClipSettings): Clip {
  const S = startAngle(from), E = easeFor(ease);
  return { dur: 2700, at(t) {
    const m = E(seg(t, 100, 2450));
    const x = clamp(part(m, 0, 0.5)), u = 1 - (1 - x) ** 2; // the straight spread, easing out as the bend takes over
    const bend = Math.max(0, part(m, 0.3, 1)), e = rotate ? smooth(part(m, 0.3, 1)) : 1, appear = out3(seg(t, 0, 300));
    return { ...REST, tilt: 0.52 * (1 - e), th: TH0, rho: bend, d: TWIST * (1 - bend),
      tail: S - (S - P0) * u, head: S + (P1 - S) * u, persp: Math.sin(Math.PI * clamp(bend)) ** 2,
      planet: appear, origin: appear, word: seg(t, 1700, 2650) };
  } };
}
// L. Option K's straight line, wound into the spiral by turning its ends: from 80% of the spread the two end planets
// circle the axis in opposite directions (the middle stays put), and the line wraps around the axis behind them.
// How far above side-on L, M and N are seen while they turn (radians). Enough for the planets' circles to read as
// circles, but low enough that a curl of the line never shows as a loop: seen from higher, the line's coils overlap
// themselves in the picture and look knotted.
const TOP = 0.28;
export function wringFrom({ from, rotate, ease }: ClipSettings): Clip {
  const S = startAngle(from), E = easeFor(ease);
  return { dur: 2700, at(t) {
    const m = E(seg(t, 100, 2450));
    const x = clamp(part(m, 0, 0.5)), u = 1 - (1 - x) ** 2; // u reaches 80% at m = 0.28
    // The turn eases in (power 1.5) so the ends don't whip round the moment it starts. Seen slightly from above, the
    // planets' circles read as loops rather than a side-to-side slide; the view lowers to the logo's as they arrive.
    const wring = Math.max(0, part(m, 0.28, 1)) ** 1.5, e = rotate ? smooth(part(m, 0.3, 1)) : 1, appear = out3(seg(t, 0, 300));
    const view = smooth(part(m, 0.45, 1));
    return { ...REST, tilt: 0.52 * (1 - e), th: TOP + (TH0 - TOP) * view, wring, tail: S - (S - P0) * u, head: S + (P1 - S) * u,
      persp: Math.sin(Math.PI * clamp(wring)) ** 2, planet: appear, origin: appear, word: seg(t, 1700, 2650) };
  } };
}
// M. Option L with about two full turns: while the ends wring the line into the spiral, the whole line also spins
// round its axis, so each planet visibly circles it about twice before settling. The spin's radius grows with the
// wring, so the straight line doesn't swing round before it starts to curve.
const TURNS = 2 - (P1 - FM) / TAU; // with the wring's own share, the top planet goes round exactly twice
export function wring2From({ from, rotate, ease }: ClipSettings): Clip {
  const S = startAngle(from), E = easeFor(ease);
  return { dur: 4600, at(t) {
    // Two clocks that overlap. The line grows over the first 1.4 s; at about 1 s, with the line roughly 80% drawn,
    // its ends start wringing almost at once (a quarter-second ramp), so the motion carries straight on. The spin of the whole line round the axis
    // eases in from rest over the same 3.3 s (it moves the line at full radius, so a sudden start would jolt it) and
    // slows into the logo. Two turns need that room, or the planets whirl.
    const line = E(seg(t, 100, 1500)), x = seg(t, 950, 4250);
    const wring = (1 - (1 - x) ** 2.4) * smooth(x / 0.08), spin = smooth(x), e = rotate ? smooth(seg(t, 1000, 4250)) : 1, appear = out3(seg(t, 0, 300));
    const view = smooth(seg(t, 2000, 4250));
    return { ...REST, tilt: 0.52 * (1 - e), th: TOP + (TH0 - TOP) * view, wring, d: -TURNS * 2 * Math.PI * (1 - spin),
      tail: S - (S - P0) * line, head: S + (P1 - S) * line, persp: Math.sin(Math.PI * clamp(wring)) ** 2, planet: appear,
      origin: appear, word: seg(t, 3400, 4550) };
  } };
}
// N. Each planet turns its own way. The straight line forms on the axis; then the planets circle the axis, moving out
// from it as they go, and the line between them winds straight into the logo's spiral: one smooth curve that grows in
// as one smooth curve that opens wider as they turn, never a smaller coil first.
// "right" and "left": the two planets turn in opposite directions round the axis, as far as the logo's own twist
// takes them (a little over half a turn each). Any further opposite turning would have to be wound into the line
// first as an extra, tighter coil, which reads as a small spiral before the real one. "left" is the same turn seen
// from slightly below instead of above, so each planet's circle runs the other way round.
// "topLeft" and "topRight": the whole line also turns round the axis, two turns, so the planets go round about
// twice, the same way round the axis, which reads as one turning left and the other right.
function twirlPlan(spin: Spin) {
  const half = P1 - FM;
  const [top, bottom] = spin === "right" || spin === "left" ? [half, -half] : spin === "topLeft" ? [-2 * TAU + half, -2 * TAU - half] : [2 * TAU + half, 2 * TAU - half];
  return { W0: 1 - (top - bottom) / (2 * half), D0: (top + bottom) / 2, below: spin === "left" };
}
export function twirlFrom({ from, rotate, ease, spin = "right" }: ClipSettings): Clip {
  const S = startAngle(from), E = easeFor(ease), { W0, D0, below } = twirlPlan(spin), top = below ? -TOP : TOP;
  return { dur: 4600, at(t) {
    const line = E(seg(t, 100, 1500)), x = seg(t, 850, 4250);
    const turn = (1 - (1 - x) ** 2.2) * smooth(x / 0.08), wring = W0 + (1 - W0) * turn;
    const e = rotate ? smooth(seg(t, 1000, 4250)) : 1, appear = out3(seg(t, 0, 300)), view = smooth(seg(t, 2000, 4250));
    const th = top + (TH0 - top) * view;
    // The whole line leaves the axis together as it winds, so at every moment it is one smooth curve: a straight line
    // at first, then the logo's spiral, opening wider as the planets turn. The width is capped where the view from
    // above would make the curve double back on itself.
    const limit = 0.8 * H.k * Math.cos(th) / Math.cos(TH0) / (Math.max(1e-3, Math.abs(Math.sin(th))) * H.R * Math.max(1e-3, Math.abs(wring)));
    const out = Math.min(smooth(seg(t, 850, 2600)), limit);
    return { ...REST, tilt: 0.52 * (1 - e), th, wring, out, d: -D0 * (1 - turn), tail: S - (S - P0) * line, head: S + (P1 - S) * line,
      persp: Math.sin(Math.PI * clamp(turn)) ** 2, planet: appear, origin: appear, word: seg(t, 3400, 4550) };
  } };
}
// I. The sun climbs a straight axis tilted 30 degrees, seen from above, while the planet circles it; the axis rights
// itself, the dashed path closes into the solid line and the sun leaves.
export function sunFrom({ rotate, ease }: ClipSettings): Clip {
  const E = easeFor(ease);
  return { dur: 2900, at(t) {
    const m = E(seg(t, 150, 2450)), e = rotate ? smooth(part(m, 0.4, 1)) : 1;
    return { ...REST, tilt: 0.52 * (1 - e), th: 0.55 + (TH0 - 0.55) * e, head: P0 + (P1 - P0) * m, persp: 1 - e,
      planet: out3(seg(t, 0, 300)), origin: out4(clamp(part(m, 0.7, 1))), dash: 1 - smooth(part(m, 0.6, 1)),
      sun: out3(seg(t, 0, 350)) * (1 - smooth(part(m, 0.65, 1))), word: seg(t, 1800, 2850) };
  } };
}

const DEFAULTS: ClipSettings = { from: "bottom", rotate: true, ease: "smooth" };
// The new animations: an easing and the rotation can be chosen for each, and a start point for J and K.
export const ADJUSTABLE: Partial<Record<OptionKey, { make: (s: ClipSettings) => Clip; start?: StartPoint; spin?: boolean }>> = {
  twirl: { make: twirlFrom, start: "middle", spin: true },
  wring2: { make: wring2From, start: "middle" },
  wring: { make: wringFrom, start: "middle" },
  unfold: { make: unfoldFrom, start: "middle" },
  drift2: { make: driftFrom, start: "bottom" },
  drift: { make: sunFrom },
};

export const INTRO: Record<OptionKey, Clip> = {
  // J. Option I without the sun, its axis or the dashes. Both planets appear together at the start of the spiral; the
  // bottom one stays while the top one climbs, drawing the solid line, and the tilted view rights itself.
  twirl: twirlFrom({ ...DEFAULTS, from: "middle" }),
  wring2: wring2From({ ...DEFAULTS, from: "middle" }),
  wring: wringFrom({ ...DEFAULTS, from: "middle" }),
  unfold: unfoldFrom({ ...DEFAULTS, from: "middle" }),
  drift2: driftFrom(DEFAULTS),
  drift: sunFrom(DEFAULTS),
  // Corkscrew. The spiral turns exactly as fast as the planet climbs it, so the planet rises in a straight line.
  cork: { dur: 2450, at(t) {
    const head = P0 + (P1 - P0) * cruise(seg(t, 200, 1950), 0.3);
    return { ...REST, d: P1 - head, head, planet: out3(seg(t, 0, 320)), origin: out4(seg(t, 1550, 2150)), word: seg(t, 1350, 2300) };
  } },
  // In the round. The climb seen from 34 degrees above; the camera lowers to the logo's view before the planet arrives.
  round: { dur: 2500, at(t) {
    const u = cruise(seg(t, 180, 1950), 0.28), e = inOut(seg(t, 650, 1750));
    return { ...REST, th: 0.6 + (TH0 - 0.6) * e, head: P0 + (P1 - P0) * u, planet: out3(seg(t, 0, 320)), origin: out4(seg(t, 1700, 2300)), persp: 1 - e, word: seg(t, 1500, 2420) };
  } },
  // The straight path. A vertical line first (orbit radius 0), which then opens and twists into the spiral.
  line: { dur: 2450, at(t) {
    const u = inOut(seg(t, 150, 1000)), e = inOut(seg(t, 820, 2200));
    return { d: TAU * 0.5 * (1 - e), th: TH0, rho: e, head: P0 + (P1 - P0) * u, planet: out3(seg(t, 0, 300)), origin: out4(seg(t, 650, 1250)), alpha: 1,
      persp: Math.sin(Math.PI * e) ** 2, word: seg(t, 1400, 2350) };
  } },
  // Along its own path. The finished mark slides up its own spiral.
  glide: { dur: 2200, at(t) {
    const u = seg(t, 0, 2100);
    return { ...REST, glide: TAU * 0.4 * (1 - inOut(u)), alpha: seg(t, 0, 450), persp: Math.sin(Math.PI * u) ** 2, word: seg(t, 900, 1950) };
  } },
  // Settle. The finished mark eases through the last part of a turn.
  settle: { dur: 1700, at(t) {
    const u = seg(t, 60, 1650);
    return { ...REST, d: TAU * 0.42 * (1 - out3(u)), alpha: seg(t, 0, 260), persp: 1 - out3(u), word: seg(t, 450, 1400) };
  } },
  // A. Top view first (a circle), then the camera tilts to the side while the planet finishes its orbit.
  orbit: { dur: 2500, at(t) {
    const u = cruise(seg(t, 180, 1950), 0.28);
    return { d: 0, th: Math.PI / 2 + (TH0 - Math.PI / 2) * inOut(seg(t, 780, 1750)), head: P0 + (P1 - P0) * u,
      planet: out3(seg(t, 0, 320)), origin: out4(seg(t, 1700, 2300)), alpha: 1, persp: 0, word: seg(t, 1500, 2420) };
  } },
  // B. The whole mark fades in and turns once about its axis.
  turn: { dur: 2300, at(t) {
    const u = seg(t, 0, 2200);
    return { d: TAU * (1 - inOut(u)), th: TH0, head: P1, planet: 1, origin: 1, alpha: seg(t, 0, 420), persp: Math.sin(Math.PI * u) ** 2, word: seg(t, 1000, 2050) };
  } },
  // C. Side view. The bottom planet scales in from nothing and the climb starts while it is still growing, so a lone dot
  // never sits waiting; the planet draws the line at the logo's full weight. The wordmark stays as it is throughout.
  ascent: { dur: 2000, at(t) {
    const u = cruise(seg(t, 120, 1950), 0.3), grow = out3(seg(t, 0, 320));
    return { d: 0, th: TH0, head: P0 + (P1 - P0) * u, planet: grow, origin: grow, fixedOrigin: true, alpha: 1, persp: Math.sin(Math.PI * u) ** 2, word: 1 };
  } },
};
// Hover: one calm turn about the axis.
export const HOVER: Clip = { dur: 2200, at(t) { const u = seg(t, 0, 2200); return { ...REST, d: TAU * (1 - inOut(u)), persp: Math.sin(Math.PI * u) ** 2 }; } };
// Follow-the-cursor pose: the mark turned by `turn` radians.
export const aimPose = (turn: number): Pose => ({ ...REST, d: turn, persp: Math.min(1, Math.abs(turn) / 0.5) });

// Draws poses onto one rendered logo SVG (see LogoMark).
export class LogoView {
  private real: SVGPathElement; private live: SVGGElement; private trace: SVGPathElement; private origin: SVGCircleElement;
  private planet: SVGCircleElement; private word: SVGPathElement; private wipe: SVGLinearGradientElement; private mask: string;
  private axis: SVGPathElement; private sun: SVGCircleElement;
  constructor(svg: SVGSVGElement) {
    const q = <T extends Element>(c: string) => svg.querySelector(`[data-part="${c}"]`) as T;
    this.real = q("real"); this.live = q("live"); this.trace = q("trace"); this.origin = q("origin");
    this.planet = q("planet"); this.word = q("word"); this.wipe = q("wipe"); this.axis = q("axis"); this.sun = q("sun");
    this.mask = `url(#${svg.dataset.uid}k)`;
  }
  rest() {
    this.real.removeAttribute("visibility"); this.live.setAttribute("visibility", "hidden");
    this.word.removeAttribute("mask"); this.word.removeAttribute("transform"); this.word.removeAttribute("opacity");
  }
  draw(s: Pose) {
    this.real.setAttribute("visibility", "hidden"); this.live.removeAttribute("visibility");
    this.live.setAttribute("opacity", String(s.alpha));
    const tilt = s.tilt ?? 0;
    if (tilt) this.live.setAttribute("transform", `rotate(${(tilt * 180 / Math.PI).toFixed(3)} ${H.cx} ${(H.y0 - H.k * FM).toFixed(3)})`);
    else this.live.removeAttribute("transform");
    this.trace.setAttribute("d", traceD(s.tail ?? P0, s.head, s)); this.trace.setAttribute("stroke-width", String(s.weight ?? WEIGHT));
    // Dashes like the diagram's orbit: the gaps shrink to nothing, leaving the logo's solid line.
    const dash = s.dash ?? 0;
    if (dash > 0.001) this.trace.setAttribute("stroke-dasharray", `2.4 ${(2.8 * dash).toFixed(3)}`); else this.trace.removeAttribute("stroke-dasharray");
    // The sun sits on the axis level with the planet; its straight path runs up from below the start of the spiral.
    const sun = s.sun ?? 0;
    if (sun > 0.001) {
      const axisAt = (f: number) => point(f, { ...s, rho: 0 });
      const a = axisAt(P0 - 0.9), b = axisAt(s.head);
      this.axis.setAttribute("d", `M${a[0].toFixed(3)} ${a[1].toFixed(3)}L${b[0].toFixed(3)} ${b[1].toFixed(3)}`);
      this.axis.setAttribute("opacity", sun.toFixed(3)); this.sun.setAttribute("opacity", sun.toFixed(3));
      this.sun.setAttribute("cx", b[0].toFixed(3)); this.sun.setAttribute("cy", b[1].toFixed(3)); this.sun.setAttribute("r", (R0 * 0.62 * (0.6 + 0.4 * sun)).toFixed(3));
    } else { this.axis.setAttribute("opacity", "0"); this.sun.setAttribute("opacity", "0"); }
    const dot = (el: SVGCircleElement, f: number, scale: number, depth = DEPTH) => {
      const p = point(f, s);
      el.setAttribute("cx", p[0].toFixed(3)); el.setAttribute("cy", p[1].toFixed(3));
      el.setAttribute("r", Math.max(0, R0 * scale * (1 + depth * s.persp * Math.cos(windAngle(f, s) + s.d))).toFixed(3));
    };
    dot(this.planet, s.head, s.planet); dot(this.origin, s.tail ?? P0, s.origin, s.fixedOrigin ? 0 : DEPTH);
    // Wordmark: a soft-edged wipe from the mark outward, with a 2-unit settle.
    if (s.word >= 1) { this.word.removeAttribute("mask"); this.word.removeAttribute("transform"); this.word.removeAttribute("opacity"); }
    else {
      const e = out3(s.word), edge = 38 + (143 + 26 - 38) * e;
      this.wipe.setAttribute("x1", (edge - 26).toFixed(2)); this.wipe.setAttribute("x2", edge.toFixed(2));
      this.word.setAttribute("mask", this.mask); this.word.setAttribute("transform", `translate(${(-2 * (1 - e)).toFixed(3)} 0)`);
      this.word.setAttribute("opacity", s.word <= 0 ? "0" : "1");
    }
  }
}
