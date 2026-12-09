import type { Block, Field, TextFieldManyValidation } from "payload";
import type { EnterpriseScreenKey } from "@/components/EnterpriseScreens";
import type { MagistralScreenKey } from "@/components/MagistralScreens";
import { heading, icon, image, link, paragraph, text, textList, tileIcon } from "../fields";

export const productScreens = [
  "sites", "followup", "appointments", "physician", "recall", "assureFilters", "staffCompetency", "clinicalFax", "sopUpdate",
  "medsImport", "patientProfile", "networkPrivacy", "rxQueue", "injectionSeries", "serviceDetail", "magistralRelease",
  "central", "enterpriseOverview", "voicePhone",
] as const;

const appScreens: Record<MagistralScreenKey | EnterpriseScreenKey, string> = {
  masterFormula: "Magistral: master formula",
  formulaEngine: "Magistral: formula engine",
  riskAssessment: "Magistral: risk assessment",
  batchRecord: "Magistral: batch record",
  inventory: "Magistral: inventory",
  recalls: "Magistral: recalls",
  logs: "Magistral: logs",
  pricing: "Magistral: pricing",
  enterpriseOverview: "Enterprise: overview",
  enterprisePrograms: "Enterprise: programs",
  enterpriseNetwork: "Enterprise: network",
  enterpriseCommunication: "Enterprise: communication",
};

const cardItems = (name: string, fields: Field[], { minRows, maxRows }: { minRows?: number; maxRows?: number } = {}): Field => ({
  name,
  type: "array",
  required: true,
  minRows,
  maxRows,
  fields,
});

const articleItems: Field[] = [text("tag"), text("title"), paragraph("text"), text("meta", { required: false }), text("href", { required: false, label: "Link" })];

const tableRows: Field = { name: "rows", type: "array", required: true, fields: [textList("cells")] };

const onePerPlan: TextFieldManyValidation = (values, { blockData }) => {
  const plans = blockData && typeof blockData === "object" && "plans" in blockData && Array.isArray(blockData.plans) ? blockData.plans.length : 0;
  return values?.length === plans || `Give one value per plan (${plans}).`;
};

export const hero: Block = {
  slug: "hero",
  interfaceName: "HeroBlock",
  labels: { singular: "Hero", plural: "Heroes" },
  fields: [
    text("eyebrow", { required: false }),
    heading(),
    paragraph("description"),
    link("primary"),
    link("secondary"),
    { ...image("person", { required: false }), admin: { description: "Portrait beside the copy. Leave empty for a short page header." } },
    { name: "extras", type: "select", hasMany: true, options: ["flags", "timer", "badge"], admin: { description: "Floating product UI around the portrait." } },
    { name: "backdrop", type: "select", options: ["lines"], admin: { description: "“lines” swaps the wave and circle for the home page line art." } },
    { name: "tint", type: "select", options: ["sky"], admin: { description: "Panel colour for a page header without a portrait." } },
  ],
};

export const solutionHero: Block = {
  slug: "solutionHero",
  interfaceName: "SolutionHeroBlock",
  labels: { singular: "Solution hero", plural: "Solution heroes" },
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("description"),
    link("primary", { required: true }),
    link("secondary"),
    image("person"),
    {
      name: "liveCard",
      type: "group",
      admin: { description: "Large white card, top right." },
      fields: [text("label"), text("chip"), text("title"), text("itemTitle"), text("itemText")],
    },
    { name: "noteCard", type: "group", admin: { description: "Small dark card, bottom left." }, fields: [text("title"), text("text")] },
  ],
};

export const cards: Block = {
  slug: "cards",
  interfaceName: "CardsBlock",
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("side", { required: false }),
    cardItems("items", [text("title"), paragraph("text"), icon(), text("href", { required: false, label: "Link" })], { minRows: 2 }),
    link("action"),
  ],
};

export const reality: Block = {
  slug: "reality",
  interfaceName: "RealityBlock",
  fields: [text("eyebrow"), heading(), paragraph("side"), cardItems("items", [text("title"), paragraph("text")], { minRows: 3, maxRows: 3 })],
};

export const features: Block = {
  slug: "features",
  interfaceName: "FeaturesBlock",
  fields: [
    {
      name: "variant",
      type: "select",
      required: true,
      defaultValue: "workflow",
      options: [
        { label: "Copy left, purple art panel right", value: "workflow" },
        { label: "Teal visual left, copy right", value: "followup" },
      ],
    },
    text("eyebrow"),
    heading(),
    paragraph("description"),
    cardItems("rows", [text("title"), paragraph("text"), icon()], { minRows: 3, maxRows: 3 }),
    link("link"),
    {
      ...image("art", { required: false }),
      validate: (value: unknown, { siblingData }: { siblingData: { ui?: string | null } }) =>
        value || siblingData.ui ? true : "Choose an image or a product screen.",
    },
    { name: "ui", label: "Product screen", type: "select", options: [...productScreens], admin: { description: "Live product UI in place of the image." } },
    { name: "reverse", type: "checkbox", admin: { description: "Workflow only: art panel on the left, copy on the right." } },
  ],
};

export const twoCard: Block = {
  slug: "twoCard",
  interfaceName: "TwoCardBlock",
  fields: [
    text("eyebrow"),
    heading(),
    { name: "left", type: "group", fields: [text("title"), paragraph("text"), textList("chips")] },
    { name: "right", type: "group", fields: [text("title"), paragraph("text"), textList("chips")] },
  ],
};

export const wave: Block = {
  slug: "wave",
  interfaceName: "WaveBlock",
  fields: [text("tag"), heading(), paragraph("description", { required: false }), cardItems("items", [text("label"), icon()], { minRows: 3, maxRows: 5 })],
};

export const steps: Block = {
  slug: "steps",
  interfaceName: "StepsBlock",
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("side"),
    cardItems("items", [text("title"), paragraph("text"), icon()], { minRows: 3, maxRows: 5 }),
    link("action"),
  ],
};

const productCard = (name: string, fields: Field[] = []): Field => ({
  name,
  type: "group",
  fields: [
    text("title"),
    { ...text("highlight"), admin: { description: "Bold product name after the title." } },
    { ...paragraph("text"), admin: { description: "Put “ / ” where the line should break on desktop." } },
    link("action", { required: true }),
    ...fields,
  ],
});

export const productsGrid: Block = {
  slug: "productsGrid",
  interfaceName: "ProductsGridBlock",
  labels: { singular: "Products grid", plural: "Products grids" },
  fields: [
    text("title"),
    productCard("clinical", [image("photo")]),
    productCard("assure"),
    productCard("magistral", [text("status", { required: false }), image("photo")]),
    productCard("voice", [image("illustration")]),
    productCard("sites", [text("status", { required: false })]),
    productCard("enterprise", [text("status", { required: false })]),
    productCard("central", [text("status", { required: false })]),
  ],
};

export const cta: Block = {
  slug: "cta",
  interfaceName: "CtaBlock",
  labels: { singular: "Call to action", plural: "Calls to action" },
  fields: [text("eyebrow"), heading(), text("text", { required: false }), link("action", { required: true })],
};

export const callout: Block = {
  slug: "callout",
  interfaceName: "CalloutBlock",
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("text"),
    textList("chips", { required: false }),
    link("action"),
    { name: "tone", type: "select", defaultValue: "aqua", options: ["aqua", "lavender", "mint", "peach"] },
  ],
};

export const faq: Block = {
  slug: "faq",
  interfaceName: "FaqBlock",
  labels: { singular: "FAQ", plural: "FAQs" },
  fields: [
    text("eyebrow"),
    heading(),
    { ...text("prompt"), defaultValue: "Have a question that is not here? Ask our team." },
    { ...link("contact", { required: true }), defaultValue: { label: "Contact us", href: "/company/contact" } },
    cardItems("items", [text("q", { label: "Question" }), paragraph("a", { label: "Answer" })]),
  ],
};

export const pricing: Block = {
  slug: "pricing",
  interfaceName: "PricingBlock",
  fields: [
    heading(),
    paragraph("description"),
    cardItems("plans", [
      text("name"),
      paragraph("text"),
      { name: "monthly", type: "number", required: true, admin: { description: "Price per month, billed monthly (CAD)." } },
      { name: "yearly", type: "number", required: true, admin: { description: "Price for a year, billed yearly (CAD)." } },
      text("badge", { required: false }),
      { name: "featured", type: "checkbox" },
      cardItems("features", [text("title"), text("text", { required: false }), { name: "plus", type: "checkbox", admin: { description: "An “Everything in …” line." } }]),
      link("action", { required: true }),
    ]),
    textList("facts"),
    { ...text("compareLink"), defaultValue: "Compare all features" },
    { ...text("addonsTag"), defaultValue: "Add-ons" },
    heading("addonsTitle"),
    paragraph("addonsText"),
    cardItems("addons", [
      text("product"),
      text("status"),
      paragraph("text"),
      link("action", { required: true }),
      { name: "visual", type: "select", required: true, options: ["magistral", "portal", "enterprise"] },
    ]),
    { ...text("compareTitle"), defaultValue: "Compare plans" },
    cardItems("compare", [
      text("title"),
      cardItems("rows", [
        text("label"),
        {
          name: "values",
          type: "text",
          hasMany: true,
          required: true,
          validate: onePerPlan,
          admin: { description: "One per plan, in plan order. “yes” shows a check, “no” a dash." },
        },
      ]),
    ]),
  ],
};

export const facts: Block = {
  slug: "facts",
  interfaceName: "FactsBlock",
  fields: [cardItems("items", [text("value"), text("label")])],
};

const formFieldBlocks: Block[] = [
  {
    slug: "formInput",
    interfaceName: "FormInputField",
    labels: { singular: "Text input", plural: "Text inputs" },
    fields: [
      text("label"),
      { name: "kind", type: "select", required: true, defaultValue: "text", options: ["text", "email", "tel"] },
      { name: "optional", type: "checkbox" },
      { name: "half", type: "checkbox", admin: { description: "Half width on desktop." } },
    ],
  },
  {
    slug: "formSelect",
    interfaceName: "FormSelectField",
    labels: { singular: "Dropdown", plural: "Dropdowns" },
    fields: [text("label"), textList("options"), { name: "half", type: "checkbox", admin: { description: "Half width on desktop." } }],
  },
  {
    slug: "formChecks",
    interfaceName: "FormChecksField",
    labels: { singular: "Checkboxes", plural: "Checkboxes" },
    fields: [text("label"), textList("options")],
  },
  {
    slug: "formTextarea",
    interfaceName: "FormTextareaField",
    labels: { singular: "Long answer", plural: "Long answers" },
    fields: [text("label"), { name: "optional", type: "checkbox" }],
  },
];

export const form: Block = {
  slug: "form",
  interfaceName: "FormBlock",
  fields: [
    { name: "hero", type: "checkbox", admin: { description: "Opens the page: header panel and line art, copy left, form right." } },
    text("eyebrow", { required: false }),
    heading(),
    paragraph("description"),
    text("formTitle", { required: false }),
    paragraph("formDescription", { required: false }),
    { name: "fields", type: "blocks", required: true, blocks: formFieldBlocks },
    paragraph("consent", { required: false }),
    text("submit"),
    text("success"),
    {
      name: "contacts",
      type: "array",
      admin: { description: "Contact details under the description." },
      fields: [
        { name: "icon", type: "select", required: true, options: ["mail", "clock", "help"] },
        text("title"),
        text("text"),
        text("href", { required: false, label: "Link" }),
      ],
    },
  ],
};

export const journal: Block = {
  slug: "journal",
  interfaceName: "JournalBlock",
  labels: { singular: "Article index", plural: "Article indexes" },
  fields: [text("title"), paragraph("description"), textList("filters", { required: false }), cardItems("items", articleItems), text("empty", { required: false })],
};

export const list: Block = {
  slug: "list",
  interfaceName: "ListBlock",
  labels: { singular: "Article list", plural: "Article lists" },
  fields: [text("eyebrow"), heading(), textList("filters", { required: false }), cardItems("items", articleItems), text("empty", { required: false })],
};

export const legal: Block = {
  slug: "legal",
  interfaceName: "LegalBlock",
  fields: [
    text("updated", { required: false }),
    paragraph("intro"),
    textList("summary", { required: false }),
    cardItems("sections", [text("title"), paragraph("body", { required: false })]),
    paragraph("note", { required: false }),
  ],
};

export const documentBlock: Block = {
  slug: "document",
  interfaceName: "DocumentBlock",
  fields: [
    text("title"),
    paragraph("description"),
    text("updated", { required: false }),
    paragraph("intro", { required: false }),
    textList("summary", { required: false }),
    cardItems("sections", [
      text("title"),
      paragraph("body", { required: false }),
      textList("list", { required: false }),
      { name: "table", type: "group", fields: [textList("columns", { required: false }), { ...tableRows, required: false }] },
    ]),
    paragraph("note", { required: false }),
  ],
};

export const table: Block = {
  slug: "table",
  interfaceName: "TableBlock",
  fields: [text("eyebrow"), heading(), textList("columns"), tableRows, paragraph("note", { required: false })],
};

export const evidence: Block = {
  slug: "evidence",
  interfaceName: "EvidenceBlock",
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("side", { required: false }),
    cardItems("items", [text("question"), { name: "product", type: "select", required: true, options: ["Assure", "Clinical", "Magistral"] }, paragraph("answer")]),
    paragraph("note", { required: false }),
  ],
};

export const versus: Block = {
  slug: "versus",
  interfaceName: "VersusBlock",
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("side", { required: false }),
    cardItems("items", [text("title"), paragraph("text"), paragraph("before"), paragraph("after")]),
  ],
};

export const compare: Block = {
  slug: "compare",
  interfaceName: "CompareBlock",
  fields: [text("eyebrow"), heading(), paragraph("description", { required: false }), cardItems("items", [text("title"), paragraph("text"), tileIcon()])],
};

const roiInput = (name: string): Field => ({
  name,
  type: "group",
  fields: [text("label", { label: "Label" }), { name: "value", label: "Starting value", type: "number", required: true, min: 0, admin: { width: "50%" } }],
});

export const roi: Block = {
  slug: "roi",
  interfaceName: "RoiBlock",
  labels: { singular: "ROI calculator", plural: "ROI calculators" },
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("description"),
    text("inputsTitle"),
    {
      name: "inputs",
      type: "group",
      fields: [
        roiInput("visits"),
        roiInput("fee"),
        roiInput("vaccinations"),
        roiInput("incidents"),
        roiInput("hourlyCost"),
        roiInput("minutesPerService"),
        roiInput("minutesPerIncident"),
        roiInput("minutesPerVisit"),
      ],
    },
    text("planLabel"),
    cardItems("plans", [
      text("name"),
      { name: "monthly", type: "number", required: true, min: 0, admin: { description: "Monthly price (CAD). Keep it in step with the pricing page." } },
      { name: "clinical", type: "checkbox", admin: { description: "Includes clinical services." } },
      { name: "assure", type: "checkbox", admin: { description: "Includes incident reporting." } },
      { name: "preselected", type: "checkbox", admin: { description: "Selected when the page opens." } },
    ], { minRows: 1 }),
    paragraph("assumptionsNote"),
    text("resultsTitle"),
    {
      name: "results",
      type: "group",
      fields: [text("hoursSaved"), text("timeValue"), text("extraVisits"), text("extraRevenue"), text("cost"), text("net")],
    },
    paragraph("disclaimer"),
  ],
};

export const featureIndex: Block = {
  slug: "featureIndex",
  interfaceName: "FeatureIndexBlock",
  labels: { singular: "Feature index", plural: "Feature indexes" },
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("side", { required: false }),
    cardItems("groups", [
      text("title"),
      text("text", { required: false }),
      { name: "features", type: "relationship", relationTo: "features", hasMany: true, required: true },
      { name: "screen", type: "select", options: Object.entries(appScreens).map(([value, label]) => ({ value, label })), admin: { description: "App screen shown in place of the feature list." } },
    ]),
    { name: "split", type: "checkbox", admin: { description: "Several groups: show them as two lists, the second mirrored." } },
    {
      name: "second",
      type: "group",
      admin: { condition: (_, siblingData) => Boolean(siblingData.split), description: "Heading for the second list." },
      fields: [text("eyebrow", { required: false }), heading("title", { required: false }), paragraph("side", { required: false })],
    },
    {
      name: "wording",
      type: "array",
      admin: { description: "Replace a feature's description on this page only." },
      fields: [{ name: "feature", type: "relationship", relationTo: "features", required: true }, paragraph("text")],
    },
  ],
};

export const sectionBlocks: Block[] = [
  hero, solutionHero, cards, reality, features, twoCard, wave, steps, productsGrid, cta, callout, faq, pricing, facts, form,
  journal, list, legal, documentBlock, table, evidence, versus, compare, roi, featureIndex,
];
