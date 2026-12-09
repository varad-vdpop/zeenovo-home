// Content taken from the live chain landing page (stase-test-1.zeenovo.tech). Counts must stay in sync:
// 2 pharmacies, 1 province, 41 services, 8 categories.

export type Service = { name: string; locations: number };
export type Category = { id: string; name: string; description: string; services: Service[] };
export type Group = { id: string; name: string; summary: string; categories: Category[] };

export const chain = {
  name: "Enterprise-Demo-Chain",
  province: "Alberta",
  pharmacies: 2,
};

export const groups: Group[] = [
  {
    id: "vaccines",
    name: "Vaccines",
    summary: "COVID-19, flu, routine and travel vaccines, plus injections of your prescribed medication.",
    categories: [
      {
        id: "covid",
        name: "Covid Vaccination",
        description: "Up-to-date COVID-19 vaccines, given by a pharmacist.",
        services: [
          { name: "COVID-19 2", locations: 1 },
          { name: "COVID-19 Vaccine", locations: 2 },
          { name: "Service-covid-vaccination-qa", locations: 1 },
        ],
      },
      {
        id: "flu",
        name: "Flu Vaccination",
        description: "Seasonal flu shots, given by a pharmacist.",
        services: [
          { name: "FLU 2", locations: 1 },
          { name: "Flu Shot", locations: 2 },
          { name: "High-Dose Flu Shot (65+)", locations: 1 },
          { name: "Service-flu-vaccination-qa", locations: 1 },
        ],
      },
      {
        id: "flu-covid",
        name: "Flu+Covid Vaccination",
        description: "Up-to-date COVID-19 vaccines, given by a pharmacist.",
        services: [
          { name: "Flu Shot and COVID-19 Vaccine", locations: 2 },
          { name: "FLU+COVID 2", locations: 1 },
          { name: "FLU+COVID-19 3", locations: 1 },
          { name: "Service-flyAndCovid-vaccination", locations: 1 },
        ],
      },
      {
        id: "injection",
        name: "Medicine Injection",
        description: "Injections of your prescribed medication, given by a pharmacist.",
        services: [
          { name: "Prolia Injection", locations: 2 },
          { name: "Service-medicine-injection-qa", locations: 1 },
        ],
      },
      {
        id: "other-vaccination",
        name: "Other Vaccination",
        description: "Routine and travel vaccines, given by a pharmacist.",
        services: [
          { name: "Other Vaccine", locations: 2 },
          { name: "Service-other-vaccination-qa", locations: 1 },
          { name: "Shingrix Injection", locations: 1 },
        ],
      },
    ],
  },
  {
    id: "minor-ailments",
    name: "Minor ailments",
    summary: "A pharmacist can assess common conditions and prescribe treatment, without a doctor visit.",
    categories: [
      {
        id: "minor-ailment",
        name: "Minor Ailment",
        description: "A pharmacist can assess common conditions and prescribe treatment, without a doctor visit.",
        services: [
          { name: "Acne", locations: 2 },
          { name: "Allergic Rhinitis", locations: 2 },
          { name: "Allergic Rhinitis (Copy)", locations: 1 },
          { name: "Atopic Dermatitis (Eczema)", locations: 1 },
          { name: "Contact Dermatitis", locations: 1 },
          { name: "Diaper Dermatitis", locations: 1 },
          { name: "Fever (Age 12 yrs to 30yrs and No allergies or Medical History)", locations: 2 },
          { name: "Fever Treatment", locations: 1 },
          { name: "Gastroesophageal Reflux Disease (GERD)", locations: 1 },
          { name: "Headache", locations: 2 },
          { name: "Pink Eye (Conjunctivitis)", locations: 1 },
          { name: "Seasonal Allergies (Allergic Rhinitis)", locations: 1 },
          { name: "Seasonal Allergies (Allergic Rhinitis) (Copy)", locations: 1 },
          { name: "Service-minor-ailment-qa", locations: 1 },
          { name: "Test other sub cat service", locations: 1 },
          { name: "Test service on the sub category view on the landing page - Service", locations: 1 },
          { name: "Urinary Tract Infection (UTI)", locations: 1 },
        ],
      },
    ],
  },
  {
    id: "health-checks",
    name: "Health checks",
    summary: "Quick checks at the pharmacy, with results explained on the spot.",
    categories: [
      {
        id: "poct",
        name: "Point of Care Testing",
        description: "Quick checks at the pharmacy, with results explained on the spot.",
        services: [
          { name: "Blood Glucose", locations: 2 },
          { name: "Blood Pressure", locations: 2 },
          { name: "Hemoglobin", locations: 1 },
          { name: "INR", locations: 1 },
        ],
      },
    ],
  },
  {
    id: "prescriptions",
    name: "Prescriptions",
    summary: "Renew or adjust an ongoing prescription with a pharmacist.",
    categories: [
      {
        id: "prescription",
        name: "Prescription",
        description: "Renew or adjust an ongoing prescription with a pharmacist.",
        services: [
          { name: "New Prescription", locations: 2 },
          { name: "Refill Prescription", locations: 1 },
          { name: "Renewal Prescription", locations: 1 },
          { name: "Transfer Prescription", locations: 1 },
        ],
      },
    ],
  },
];

export const allServices = groups.flatMap((group) =>
  group.categories.flatMap((category) =>
    category.services.map((service) => ({ ...service, groupId: group.id, category: category.name })),
  ),
);

export const serviceCount = allServices.length;
export const categoryCount = groups.reduce((sum, group) => sum + group.categories.length, 0);

export const groupCount = (group: Group) => group.categories.reduce((sum, c) => sum + c.services.length, 0);

// Staging data carries QA and duplicate entries. Marketing surfaces (the condition list, the search demo)
// show only the clean names; the catalog lists everything so its counts match the booking system.
const isPlaceholder = (name: string) => /^service-|^test |\(copy\)|qa$/i.test(name);
export const isCleanName = (name: string) => !isPlaceholder(name);

export const categories = groups.flatMap((group) => group.categories.map((category) => ({ ...category, groupId: group.id, groupName: group.name })));
export type FlatCategory = (typeof categories)[number];

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
