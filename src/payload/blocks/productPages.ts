import type { ArrayField, Block, Field, GroupField, SelectField } from "payload";
import { capabilityIcons, clinicalConditionIcons, conditionIcons, connectedIcons, serviceIcons, vaccineIcons } from "@/components/productPages/icons";
import { heading, icon, image, link, paragraph, sectionHead, text, tileIcon } from "../fields";

const items = (name: string, fields: Field[], { minRows, maxRows }: { minRows?: number; maxRows?: number } = {}): ArrayField => ({
  name,
  type: "array",
  required: true,
  minRows,
  maxRows,
  fields,
});

const group = (name: string, fields: Field[], description?: string): GroupField => ({ name, type: "group", admin: description ? { description } : undefined, fields });

const iconFrom = (registry: Record<string, string>): SelectField => ({ name: "icon", type: "select", required: true, options: Object.keys(registry) });

const featureRows = items("rows", [text("title"), paragraph("text"), icon()]);

const panel = (name: string, description: string) => group(name, [text("title"), paragraph("text")], description);

const heroCopy: Field[] = [text("eyebrow"), heading(), paragraph("description"), link("primary", { required: true }), link("secondary", { required: true })];

export const clinicalHero: Block = {
  slug: "clinicalHero",
  interfaceName: "ClinicalHeroBlock",
  fields: [...heroCopy, image("person")],
};

export const clinicalServices: Block = {
  slug: "clinicalServices",
  interfaceName: "ClinicalServicesBlock",
  fields: [
    ...sectionHead({ side: true }),
    items("services", [
      text("title"),
      iconFrom(serviceIcons),
      { name: "tone", type: "select", required: true, options: ["purple", "lavender", "peach", "aqua"] },
      { ...text("badge", { required: false }), admin: { description: "Availability label beside the number, e.g. Early access." } },
    ]),
  ],
};

export const clinicalMinorAilments: Block = {
  slug: "clinicalMinorAilments",
  interfaceName: "ClinicalMinorAilmentsBlock",
  fields: [...sectionHead({ side: true }), image("photo"), items("conditions", [text("title"), iconFrom(clinicalConditionIcons)]), link("action", { required: true })],
};

export const clinicalMoreServices: Block = {
  slug: "clinicalMoreServices",
  dbName: "clinical_more",
  interfaceName: "ClinicalMoreServicesBlock",
  fields: [
    text("eyebrow"),
    heading(),
    group("vaccinations", [text("title"), paragraph("text"), items("vaccines", [text("title"), iconFrom(vaccineIcons)]), image("person")], "Large card, left."),
    group("prescriptions", [text("title"), paragraph("text"), items("requests", [text("title"), text("detail"), tileIcon()])], "Card, right."),
    group("appointments", [text("title"), paragraph("text"), items("features", [text("title"), tileIcon()])], "Wide card, below. The first feature is highlighted."),
  ],
};

export const clinicalWorkflow: Block = {
  slug: "clinicalWorkflow",
  interfaceName: "ClinicalWorkflowBlock",
  fields: [text("eyebrow"), heading(), paragraph("description"), featureRows],
};

export const clinicalAfterAssessment: Block = {
  slug: "clinicalAfterAssessment",
  dbName: "clinical_after",
  interfaceName: "ClinicalAfterAssessmentBlock",
  fields: [
    text("eyebrow"),
    heading(),
    group("patients", [text("title"), paragraph("text"), items("chips", [text("title"), icon()]), image("image")], "Card, left."),
    group("documentation", [text("title"), paragraph("text"), items("chips", [text("title"), icon()])], "Card, right."),
  ],
};

export const clinicalFollowup: Block = {
  slug: "clinicalFollowup",
  interfaceName: "ClinicalFollowupBlock",
  fields: [text("eyebrow"), heading(), paragraph("description"), featureRows],
};

export const clinicalConnected: Block = {
  slug: "clinicalConnected",
  interfaceName: "ClinicalConnectedBlock",
  fields: [text("eyebrow"), heading(), items("steps", [text("title"), iconFrom(connectedIcons)], { minRows: 2, maxRows: 6 })],
};

export const minorAilmentsHero: Block = {
  slug: "minorAilmentsHero",
  interfaceName: "MinorAilmentsHeroBlock",
  fields: [...heroCopy, image("person")],
};

export const minorAilmentsCapabilities: Block = {
  slug: "minorAilmentsCapabilities",
  interfaceName: "MinorAilmentsCapabilitiesBlock",
  fields: [...sectionHead({ side: true }), items("cards", [text("title"), paragraph("text"), iconFrom(capabilityIcons)], { minRows: 4, maxRows: 4 })],
};

export const minorAilmentsConditions: Block = {
  slug: "minorAilmentsConditions",
  dbName: "minor_conditions",
  interfaceName: "MinorAilmentsConditionsBlock",
  fields: [
    ...sectionHead({ side: true }),
    { ...items("groups", [text("title"), items("conditions", [text("title"), iconFrom(conditionIcons)])]), admin: { description: "The first group spans the full width." } },
  ],
};

export const minorAilmentsAssessment: Block = {
  slug: "minorAilmentsAssessment",
  interfaceName: "MinorAilmentsAssessmentBlock",
  fields: [text("eyebrow"), heading(), paragraph("description"), featureRows],
};

export const minorAilmentsAfterVisit: Block = {
  slug: "minorAilmentsAfterVisit",
  interfaceName: "MinorAilmentsAfterVisitBlock",
  fields: [
    ...sectionHead({ side: true }),
    group("physician", [text("eyebrow"), text("title"), paragraph("text")], "Card, left."),
    group("followup", [text("eyebrow"), text("title"), paragraph("text")], "Card, right."),
  ],
};

export const independentWeek: Block = {
  slug: "independentWeek",
  interfaceName: "IndependentWeekBlock",
  fields: [...sectionHead({ side: true }), items("days", [text("title"), paragraph("text"), icon()], { minRows: 2, maxRows: 5 })],
};

export const incidentHero: Block = {
  slug: "incidentHero",
  interfaceName: "IncidentHeroBlock",
  fields: heroCopy,
};

export const incidentAnalytics: Block = {
  slug: "incidentAnalytics",
  interfaceName: "IncidentAnalyticsBlock",
  fields: [
    ...sectionHead({ side: true }),
    panel("trend", "Wide panel, top left."),
    panel("factors", "Panel, top right."),
    panel("compliance", "Panel, bottom left."),
    panel("cases", "Panel, bottom right."),
  ],
};

export const incidentCompliance: Block = {
  slug: "incidentCompliance",
  interfaceName: "IncidentComplianceBlock",
  fields: [...sectionHead({ side: true }), image("list"), image("photo")],
};

export const incidentAfterVisit: Block = {
  slug: "incidentAfterVisit",
  interfaceName: "IncidentAfterVisitBlock",
  fields: [text("eyebrow"), heading(), panel("cqi", "Card, left."), panel("actions", "Card, right.")],
};

export const productPagesBlocks: Block[] = [
  clinicalHero, clinicalServices, clinicalMinorAilments, clinicalMoreServices, clinicalWorkflow, clinicalAfterAssessment, clinicalFollowup, clinicalConnected,
  minorAilmentsHero, minorAilmentsCapabilities, minorAilmentsConditions, minorAilmentsAssessment, minorAilmentsAfterVisit,
  independentWeek,
  incidentHero, incidentAnalytics, incidentCompliance, incidentAfterVisit,
];
