import type { ProvinceHeroBlock } from "@/components/blocks/types";
import { provinceMaps, type ProvinceMapKey } from "@/components/provinces/provinceMaps";
import type { PageSeed } from "./pages";

const demo = { label: "Book a Demo", href: "/book-a-demo" };
const trial = { label: "Start Free Trial", href: "https://auth.zeenovo.com/signup" };
const reality = { title: "The week-to-week reality.", side: "Pharmacy work rarely arrives one role, or one program, at a time." };

const hero = (map: ProvinceHeroBlock["map"], name: string, title: string, description: string): ProvinceHeroBlock => ({
  blockType: "provinceHero",
  eyebrow: `${name} · Canada`,
  title,
  description,
  primary: demo,
  secondary: trial,
  map,
});

function province(key: ProvinceMapKey): PageSeed {
  const { name } = provinceMaps[key];
  return {
    title: name,
    path: `/provinces/${key}`,
    template: "province",
    meta: {
      title: `Pharmacy software for ${name} pharmacies | ZeeNovo`,
      description: `Online booking, guided clinical visits, vaccine records, physician fax, follow-up and a safety program, set up for ${name} community pharmacies.`,
    },
    layout: [
      hero(key, name, `ZeeNovo for / ${name} pharmacies.`, `Online booking, guided clinical visits, vaccine records, physician fax and follow-up, with billing PINs and services set up for ${name}.`),
      {
        blockType: "provinceReality",
        eyebrow: `${name} practice`,
        ...reality,
        items: [
          { title: "Services compete for one team.", text: "Assessments, immunization and dispensing share the same day." },
          { title: "Every service needs a complete record.", text: "Decision, outcome and physician communication must be on file." },
          { title: "Standards apply daily, not at inspection.", text: "Records should be produced by the workflow, not rebuilt for an assessment." },
        ],
      },
      {
        blockType: "cards",
        eyebrow: "On ZeeNovo",
        title: `What ${name} pharmacies / run on ZeeNovo`,
        items: [
          { title: "Online booking", text: "On your own pharmacy website.", icon: "storefront" },
          { title: "Guided clinical visits", text: "For the services your pharmacy offers, with physician fax and follow-up from the record.", icon: "redFlag" },
          { title: "Vaccine clinics", text: "Lot and expiry capture, dose reminders.", icon: "vaccination" },
          { title: "Safety program", text: "Incident reporting, CQI meetings, self-assessment and SOP sign-off.", icon: "safety" },
          { title: "Billing PINs", text: `Set up for ${name}.`, icon: "province" },
          { title: "Provincial forms", text: "Coming soon.", icon: "record" },
        ],
      },
      { blockType: "cta", eyebrow: "Get started", title: `Ask what's available / in ${name}.`, action: demo },
    ],
  };
}

const ontario: PageSeed = {
  title: "Ontario",
  path: "/provinces/ontario",
  template: "province",
  meta: { title: "Pharmacy software for Ontario pharmacies | ZeeNovo", description: "Minor ailments, flu and COVID-19 clinics, MedsCheck with Ontario forms, billing PINs on every visit and a safety program for OCP assessments." },
  layout: [
    hero("ontario", "Ontario", "Built in Ontario, / for Ontario pharmacies.", "Minor ailment visits, flu and COVID-19 clinics and MedsCheck reviews, with the correct billing PIN on every visit and safety records ready for your next OCP assessment."),
    {
      blockType: "provinceReality",
      eyebrow: "Ontario practice",
      ...reality,
      items: [
        { title: "Services compete for one team.", text: "Minor ailments, MedsCheck and immunization share the same staff and hours." },
        { title: "A visit isn't billable until it's documented.", text: "Decision, outcome and follow-up must be on file." },
        { title: "Assessment evidence should already exist.", text: "Records built after notice are incomplete records." },
      ],
    },
    {
      blockType: "cards",
      eyebrow: "Funded services",
      title: "Get paid for the clinical / work you already do.",
      items: [
        { title: "Minor ailments", text: "Every assessment documented with its outcome. Billing PIN shown for the visit mode and whether you prescribed.", icon: "redFlag" },
        { title: "MedsCheck", text: "Queue of due patients, automatic invitations and Ontario forms filled in. Early access.", icon: "record" },
        { title: "Flu and COVID-19", text: "Group bookings fill clinic days. Every dose recorded with DIN, lot and expiry.", icon: "vaccination" },
        { title: "Safety program", text: "Incident data submitted to ISMP Canada, plus CQI and SOP records for OCP assessments.", icon: "safety" },
      ],
      action: { label: "Estimate Your Pharmacy's Numbers", href: "/pricing/roi-calculator" },
    },
    {
      blockType: "table",
      eyebrow: "With ZeeNovo",
      title: "What Ontario pharmacies / run on ZeeNovo",
      columns: ["Program", "On ZeeNovo"],
      rows: [
        ["Minor ailments", "Guided visits for the conditions Ontario pharmacists can assess."],
        ["Publicly funded flu and COVID-19", "Group bookings, lot and expiry capture, dose reminders."],
        ["MedsCheck · Early access", "Annual, Follow-up, Diabetes and At Home, with Ontario forms filled in."],
        ["Billing PINs", "By service, visit mode and outcome."],
        ["Ontario forms · Coming soon", "OHIP+ attestation, frequency of dispensing, smoking cessation, narcotic destruction, loss/theft and more."],
        ["Incident reporting", "Near misses and incidents, submitted to ISMP Canada."],
      ].map((cells) => ({ cells })),
    },
    {
      blockType: "faq",
      eyebrow: "Questions",
      title: "Common questions.",
      prompt: "Have a question that is not here? Ask our team.",
      contact: { label: "Contact us", href: "/company/contact" },
      items: [{ q: "Is ZeeNovo approved by OCP?", a: "No. OCP doesn't approve or endorse software. ZeeNovo keeps the records your practice needs." }],
    },
    { blockType: "cta", eyebrow: "Get started", title: "See ZeeNovo with your / own Ontario services.", action: demo },
  ],
};

const provinceKeys: ProvinceMapKey[] = ["alberta", "british-columbia", "saskatchewan", "nova-scotia", "new-brunswick", "manitoba"];

const overview: PageSeed = {
  title: "ZeeNovo by province",
  path: "/provinces",
  template: "default",
  meta: { title: "ZeeNovo by province | Canadian pharmacy software", description: "Services, billing PINs and forms set up for the province you practise in. Ontario, Alberta, BC, Saskatchewan, Nova Scotia, New Brunswick, Manitoba." },
  layout: [
    { blockType: "hero", tint: "sky", eyebrow: "Canada", title: "Set up for your / province's programs.", description: "Pharmacist scope differs by province. ZeeNovo's services, billing PINs and forms follow the province you practise in.", primary: demo, secondary: trial },
    {
      blockType: "cards",
      eyebrow: "Explore by province",
      title: "Choose your province.",
      side: "Each page lists what ZeeNovo supports there today.",
      items: [
        { title: "Ontario", text: "Minor ailments, MedsCheck, flu and COVID-19 clinics, and billing PINs.", icon: "province", href: "/provinces/ontario" },
        ...provinceKeys.map((key) => ({ title: provinceMaps[key].name, text: "Online booking, guided visits, vaccine records and billing PINs set up for the province.", icon: "province" as const, href: `/provinces/${key}` })),
      ],
    },
    { blockType: "cta", eyebrow: "Get started", title: "See ZeeNovo with / your own services.", action: demo },
  ],
};

export async function provincesPages(): Promise<PageSeed[]> {
  return [overview, ontario, ...provinceKeys.map(province)];
}
