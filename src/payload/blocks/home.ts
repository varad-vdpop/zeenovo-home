import type { Block, Field } from "payload";
import { heading, icon, image, link, paragraph, text, textList, tileIcon } from "../fields";

const items = (name: string, fields: Field[], { minRows, maxRows }: { minRows?: number; maxRows?: number } = {}): Field => ({
  name,
  type: "array",
  required: true,
  minRows,
  maxRows,
  fields,
});

const brokenText: Field = { ...paragraph("text"), admin: { description: "Put “ / ” where the line should break." } };

const card = (name: string, fields: Field[] = []): Field => ({ name, type: "group", fields: [heading(), brokenText, ...fields] });

const status = text("status", { required: false });

const highlight = (description: string): Field => ({ ...text("highlight"), admin: { description } });

export const homeHero: Block = {
  slug: "homeHero",
  interfaceName: "HomeHeroBlock",
  labels: { singular: "Home hero", plural: "Home heroes" },
  fields: [
    { ...image("avatars"), hasMany: true, minRows: 2, maxRows: 2, admin: { description: "Two small portraits beside the social proof line." } },
    text("proof", { label: "Social proof" }),
    heading(),
    highlight("Bold last line of the heading."),
    paragraph("description"),
    link("action", { required: true }),
    image("photo"),
  ],
};

export const homeLogos: Block = {
  slug: "homeLogos",
  interfaceName: "HomeLogosBlock",
  labels: { singular: "Logo ticker", plural: "Logo tickers" },
  fields: [text("title"), { ...image("logos"), hasMany: true, minRows: 3, admin: { description: "Shown in a moving strip. The alt text names each pharmacy." } }],
};

export const homeResults: Block = {
  slug: "homeResults",
  interfaceName: "HomeResultsBlock",
  labels: { singular: "Results counters", plural: "Results counters" },
  fields: [
    items("results", [
      { name: "value", type: "number", required: true, admin: { description: "Counts up from 0 when the row scrolls into view." } },
      text("prefix", { required: false }),
      text("suffix", { required: false }),
      { ...text("word", { required: false }), admin: { description: "Shown in place of the number, without the count-up." } },
      text("label"),
    ], { minRows: 4, maxRows: 4 }),
  ],
};

export const homeValues: Block = {
  slug: "homeValues",
  interfaceName: "HomeValuesBlock",
  labels: { singular: "Values wave", plural: "Values waves" },
  fields: [text("eyebrow"), heading(), items("items", [text("label"), icon()], { minRows: 5, maxRows: 5 })],
};

export const homeRoles: Block = {
  slug: "homeRoles",
  interfaceName: "HomeRolesBlock",
  labels: { singular: "Role showcase", plural: "Role showcases" },
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("description"),
    items("roles", [text("title"), paragraph("text"), items("items", [text("title"), paragraph("text"), tileIcon()], { minRows: 3, maxRows: 3 })]),
  ],
};

export const homeClinical: Block = {
  slug: "homeClinical",
  interfaceName: "HomeClinicalBlock",
  labels: { singular: "Clinical bento", plural: "Clinical bentos" },
  fields: [
    text("eyebrow"),
    heading(),
    card("screening"),
    card("provinces", [textList("provinces")]),
    card("intake", [link("action", { required: true })]),
    card("flags"),
    card("testing", [link("action", { required: true }), status]),
    card("forms", [link("action", { required: true }), status]),
  ],
};

export const homeServices: Block = {
  slug: "homeServices",
  interfaceName: "HomeServicesBlock",
  labels: { singular: "Services photo grid", plural: "Services photo grids" },
  fields: [text("eyebrow"), heading(), items("items", [text("title"), image("photo"), text("href", { label: "Link" })], { minRows: 4, maxRows: 4 })],
};

export const homePhilosophy: Block = {
  slug: "homePhilosophy",
  interfaceName: "HomePhilosophyBlock",
  labels: { singular: "Philosophy band", plural: "Philosophy bands" },
  fields: [
    text("eyebrow"),
    { ...textList("phrases"), admin: { description: "The heading, in phrases that rise in one after another." } },
    highlight("Bold last phrase of the heading."),
    paragraph("text"),
    link("action", { required: true }),
  ],
};

export const homeCare: Block = {
  slug: "homeCare",
  interfaceName: "HomeCareBlock",
  labels: { singular: "Care banner", plural: "Care banners" },
  fields: [
    image("photo"),
    text("eyeLabel", { label: "Label beside the eye icon" }),
    text("biteLabel", { label: "Label beside the bee icon" }),
    heading(),
    paragraph("text"),
    link("action", { required: true }),
  ],
};

export const homeSafety: Block = {
  slug: "homeSafety",
  interfaceName: "HomeSafetyBlock",
  labels: { singular: "Safety program cards", plural: "Safety program cards" },
  fields: [
    text("eyebrow"),
    heading(),
    card("incidents"),
    card("cqi"),
    card("sops", [link("action", { required: true }), image("photo")]),
    card("ismp"),
    card("assign"),
    card("assessments"),
    card("selfAssessment"),
  ],
};

export const homeTestimonials: Block = {
  slug: "homeTestimonials",
  interfaceName: "HomeTestimonialsBlock",
  labels: { singular: "Testimonials", plural: "Testimonials" },
  fields: [text("eyebrow"), heading(), items("items", [paragraph("quote"), text("name"), text("role"), image("photo")], { minRows: 2, maxRows: 2 })],
};

export const homeCta: Block = {
  slug: "homeCta",
  interfaceName: "HomeCtaBlock",
  labels: { singular: "Home call to action", plural: "Home calls to action" },
  fields: [text("eyebrow"), heading(), link("action", { required: true })],
};

export const homeBlocks: Block[] = [
  homeHero, homeLogos, homeResults, homeValues, homeRoles, homeClinical, homeServices, homePhilosophy, homeCare, homeSafety, homeTestimonials, homeCta,
];
