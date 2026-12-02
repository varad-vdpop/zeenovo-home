// Theme presets. Each is one brand colour; every tint, ink and surface on the page is mixed from it in CSS
// (see the .page tokens in landing.module.css). Each is the most vivid colour at its hue that still gives
// at least 4.6:1 against white, so white button text stays readable.

export type Theme = { id: string; name: string; brand: string };

export const themes: Theme[] = [
  { id: "fresh", name: "Fresh green", brand: "#068553" },
  { id: "lagoon", name: "Lagoon", brand: "#05837e" },
  { id: "sky", name: "Sky blue", brand: "#1d5ff2" },
  { id: "grape", name: "Grape", brand: "#7a2cf0" },
  { id: "berry", name: "Berry", brand: "#d6187a" },
  { id: "tangerine", name: "Tangerine", brand: "#c45001" },
];

export const catalogVariants = [
  { id: "cards", name: "Category cards" },
  { id: "accordion", name: "Accordion" },
  { id: "sidebar", name: "Sidebar list" },
  { id: "filter", name: "Search and filter" },
  { id: "kinds", name: "Kind of care first" },
] as const;

export type CatalogVariant = (typeof catalogVariants)[number]["id"];
