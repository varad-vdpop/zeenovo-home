import type { GroupKey } from "./groups";
import type { BgKey } from "./HeroBackdrop";

export { default as Backdrop, type BgFocus, type BgKey, type BgTone } from "./HeroBackdrop";

export const backgrounds: { key: BgKey; label: string; note: string }[] = [
  { key: "bloom", label: "Bloom", note: "Glass petals opening from the bottom of the hero, behind the product screen." },
  { key: "ribbons", label: "Silk ribbons", note: "Three soft ribbons in mint and lavender sweeping up behind the visual." },
  { key: "aurora", label: "Aurora", note: "Curtains of light falling from the top, with fine vertical streaks. Best on the dark hero." },
  { key: "sunrise", label: "Sunrise", note: "A warm sun rising from the bottom edge, with rings spreading out from it." },
  { key: "glow", label: "Soft glow", note: "Large blurred colour orbs in peach, lavender and pink. Warm and human." },
  { key: "contours", label: "Contours", note: "Topographic lines, like a survey map, rising around the visual." },
  { key: "panes", label: "Window light", note: "Three arched windows with light falling through them onto the floor." },
  { key: "dunes", label: "Dunes", note: "Layered hills along the bottom, from sand at the back to purple at the front." },
  { key: "lines", label: "Today's lines", note: "The line art every hero uses today, for comparison." },
  { key: "flat", label: "Flat", note: "The playground's first version: a plain tint, for comparison." },
];

export const groupBackground: Record<GroupKey, BgKey> = {
  products: "bloom",
  clinical: "ribbons",
  assure: "aurora",
  platform: "sunrise",
  solutions: "glow",
  provinces: "contours",
  resources: "panes",
  company: "dunes",
};
