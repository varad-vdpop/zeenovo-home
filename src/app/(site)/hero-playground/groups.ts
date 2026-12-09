// Hero playground data. One hero design per page group, shown with the real copy of a few pages from that group so
// the design can be judged against different headlines. Every number, name and record in the visuals is sample data.

import type { ProvinceMapKey } from "@/components/provinces/provinceMaps";

export type Action = { label: string; href: string };
type Copy = { page: string; eyebrow: string; title: string; description: string; primary: Action; secondary?: Action };

const demo = { label: "Book a Demo", href: "/book-a-demo" };
const trial = { label: "Start Free Trial", href: "https://auth.zeenovo.com/signup" };
const assureDemo = { label: "Book an Assure Demo", href: "/book-a-demo" };
const earlyAccess = { label: "Ask About Early Access", href: "/book-a-demo" };

// Products: the product's own app screen, rising from the bottom of the hero.
export type StageScreen = "clinical" | "assure" | "magistral" | "sites";
export type StagePage = Copy & { screen: StageScreen };

// Clinical modules: one patient's visit, step by step, the way the module runs it.
export type TimelineStep = { time: string; title: string; detail: string };
export type TimelinePage = Copy & {
  record: { initials: string; name: string; reason: string; status: string };
  steps: TimelineStep[];
  /** Steps before this index are done; this one is in progress; the rest are still to come. */
  current: number;
};

// Assure modules: the safety record itself, as a ledger on a dark panel.
export type Tone = "peach" | "lavender" | "blue" | "mint" | "rose";
export type LedgerRow = { id: string; title: string; meta: string; status: { label: string; tone: Tone }; bar?: number };
export type LedgerPage = Copy & {
  ledger: { title: string; sub: string; action: string; stats: { value: string; label: string }[]; rows: LedgerRow[]; footer: string };
};

// About the platform: an editorial statement with a strip of proof points, no imagery.
export type StatementPage = Copy & { proof: { figure: string; text: string }[] };

// Solutions: the person the page is for, in a tinted portrait panel, with what changes for them.
export type PersonaTint = "sky" | "peach" | "lavender" | "mint";
export type RowIcon = "check" | "pin" | "mail" | "calendar";
export type PersonaPage = Copy & {
  person: { src: string; width: number; height: number };
  tint: PersonaTint;
  points: string[];
  card: { label: string; title: string; rows: ({ value: string; text: string } | { icon: RowIcon; text: string })[] };
};

// Provinces: the province itself, with the programs set up for it pinned to the map.
export type MapPage = Copy & {
  province: string;
  status: { label: string; available: boolean };
  map: { slug: ProvinceMapKey } | { image: string; width: number; height: number };
  pins: { x: number; y: number; label: string; side: "left" | "right" }[];
};

// Resources: a compact library header with search, categories and the featured piece.
export type LibraryPage = Copy & {
  search: string;
  filters: string[];
  featured: { tag: string; title: string; text: string; meta: string; action: string; icon: "guide" | "article" | "case" | "release" };
};

// Company: warm and centred, with three tiles about the people and principles behind it.
export type CompanyTile =
  | { kind: "photo"; src: string; width: number; height: number; caption: string }
  | { kind: "statement"; label: string; text: string }
  | { kind: "list"; label: string; items: string[] };
export type CompanyPage = Copy & { tiles: [CompanyTile, CompanyTile, CompanyTile] };

const people = {
  clinical: { src: "/assets/clinical/hero-pharmacist.png", width: 1086, height: 1448 },
  vaccination: { src: "/assets/clinical/vaccination-pharmacist.png", width: 1086, height: 1448 },
  minor: { src: "/assets/minor-ailments/hero-woman.png", width: 1122, height: 1402 },
  independent: { src: "/assets/independent-pharmacies-hero.png", width: 1086, height: 1448 },
  followup: { src: "/assets/minor-ailments/followup-pharmacist.png", width: 1122, height: 1402 },
};

export const stagePages: StagePage[] = [
  { page: "Clinical", eyebrow: "ZeeNovo Clinical", title: "Every clinical service, / end-to-end workflow.", description: "Minor ailments, vaccines, injections and prescription requests on one record, with physician fax, automated follow-up and billing PINs.", primary: { label: "Book a Clinical Demo", href: "/book-a-demo" }, secondary: trial, screen: "clinical" },
  { page: "Assure", eyebrow: "ZeeNovo Assure", title: "Your safety program, / in one record.", description: "Incident reporting, CQI meetings, corrective actions, SOP sign-off and staff competency in one place. Every record your College asks for is kept as the work is done.", primary: assureDemo, secondary: trial, screen: "assure" },
  { page: "Magistral", eyebrow: "ZeeNovo Magistral · Early access", title: "Non-sterile compounding. / Calculated, signed and traceable.", description: "Versioned master formulation records, server-side calculations, PIN-signed batch stages and lot-to-patient recall tracing.", primary: earlyAccess, secondary: demo, screen: "magistral" },
  { page: "Sites", eyebrow: "ZeeNovo Sites", title: "A pharmacy website that / books patients around the clock.", description: "Your services, hours and location on a mobile-friendly site, booking live into your ZeeNovo calendar. Included with every plan.", primary: { label: "Get Your Website", href: "https://auth.zeenovo.com/signup" }, secondary: demo, screen: "sites" },
];

export const timelinePages: TimelinePage[] = [
  {
    page: "Minor ailments", eyebrow: "ZeeNovo Clinical", title: "Structured minor / ailment visits. / Fully documented.", description: "Screening that branches on every answer, red flags at the decision point, and a complete record with physician notification before the patient leaves.", primary: { label: "See a Minor Ailment Visit", href: "/book-a-demo" }, secondary: demo,
    record: { initials: "AL", name: "Amira L.", reason: "Allergic rhinitis", status: "Visit complete" },
    steps: [
      { time: "9:02", title: "Booked online", detail: "Screening answered at booking" },
      { time: "9:14", title: "Red flags checked", detail: "None found, the visit continues" },
      { time: "9:19", title: "Prescribed", detail: "Saved direction applied" },
      { time: "9:21", title: "Physician notified", detail: "Assessment and prescription faxed" },
      { time: "Day 3", title: "Follow-up", detail: "Questions sent by secure link" },
    ],
    current: 4,
  },
  {
    page: "Vaccinations", eyebrow: "ZeeNovo Clinical", title: "Vaccines and injections, / booking to next dose.", description: "Flu, COVID-19, other vaccines and pharmacist-administered injections in one module. Lot details autofill. Dose reminders bring patients back.", primary: demo, secondary: trial,
    record: { initials: "DK", name: "Daniel K.", reason: "Shingles vaccine · dose 1 of 2", status: "Dose recorded" },
    steps: [
      { time: "3:40", title: "Booked with family", detail: "Group booking, three people" },
      { time: "4:02", title: "Screened and consented", detail: "No contraindications" },
      { time: "4:06", title: "Administered", detail: "Left deltoid · lot SH2041 · exp 06/2027" },
      { time: "4:07", title: "Record completed", detail: "DIN, lot and expiry autofilled" },
      { time: "Week 8", title: "Dose 2 reminder", detail: "Email with a booking link" },
    ],
    current: 4,
  },
  {
    page: "Follow-up", eyebrow: "ZeeNovo Clinical", title: "Follow up every patient. / Call only the ones / who need it.", description: "ZeeNovo sends follow-up questions after the visit. Patients answer by secure link, and a pharmacist reviews only flagged responses.", primary: demo, secondary: trial,
    record: { initials: "RM", name: "Rosa M.", reason: "Urinary tract infection · day 3", status: "Needs review" },
    steps: [
      { time: "Mon", title: "Visit completed", detail: "Prescribed, follow-up scheduled" },
      { time: "Thu 9:00", title: "Questions sent", detail: "Three questions by secure link" },
      { time: "Thu 11:42", title: "Patient answered", detail: "Symptoms not improving" },
      { time: "Thu 11:42", title: "Flagged for review", detail: "Moved to the pharmacist's list" },
      { time: "Today", title: "Call the patient", detail: "Only flagged responses come back" },
    ],
    current: 4,
  },
  {
    page: "Medication review", eyebrow: "ZeeNovo Clinical · Early access", title: "MedsCheck, without / retyping the med list.", description: "Import the Kroll medication history PDF, complete the review, and ZeeNovo fills in the Ontario MedsCheck forms.", primary: earlyAccess, secondary: demo,
    record: { initials: "HP", name: "Harold P.", reason: "Annual MedsCheck", status: "In progress" },
    steps: [
      { time: "10:00", title: "Medication history imported", detail: "Kroll PDF · 14 medications" },
      { time: "10:06", title: "Reviewed with the patient", detail: "Adherence and side effects" },
      { time: "10:18", title: "Changes recorded", detail: "Two recommendations for the physician" },
      { time: "10:21", title: "Ontario forms filled", detail: "From what you recorded" },
      { time: "Next", title: "Signed and faxed", detail: "Copy kept on the record" },
    ],
    current: 3,
  },
];

export const ledgerPages: LedgerPage[] = [
  {
    page: "Incident reporting", eyebrow: "ZeeNovo Assure", title: "Record the close call. / Follow it through / to the fix.", description: "Guided incident and near-miss reporting, with the learning, the corrective action and the CQI follow-up on one record.", primary: assureDemo, secondary: trial,
    ledger: {
      title: "Incident log", sub: "Northfield Pharmacy · last 30 days", action: "Report incident",
      stats: [{ value: "3", label: "Open" }, { value: "2", label: "In CQI review" }, { value: "14", label: "Closed this month" }],
      rows: [
        { id: "#1042", title: "Wrong strength dispensed", meta: "Today", status: { label: "Action", tone: "peach" } },
        { id: "#1041", title: "Look-alike name, caught at check", meta: "Yesterday", status: { label: "Learning", tone: "lavender" } },
        { id: "#1039", title: "Allergy not flagged at intake", meta: "Nov 28", status: { label: "CQI review", tone: "blue" } },
        { id: "#1038", title: "Label error, caught before pickup", meta: "Nov 26", status: { label: "Closed", tone: "mint" } },
        { id: "#1036", title: "Missed refill reminder", meta: "Nov 22", status: { label: "Closed", tone: "mint" } },
      ],
      footer: "Every step kept on the record, ready for inspection",
    },
  },
  {
    page: "Self-assessment", eyebrow: "ZeeNovo Assure", title: "Find the gaps / before an inspector does.", description: "63 questions across six safety domains. Get your score, your gaps and an action plan with owners.", primary: assureDemo, secondary: trial,
    ledger: {
      title: "Pharmacy self-assessment", sub: "63 questions · six safety domains", action: "Continue",
      stats: [{ value: "84%", label: "Overall score" }, { value: "5", label: "Gaps found" }, { value: "5", label: "Actions assigned" }],
      rows: [
        { id: "01", title: "Medication storage", meta: "11 of 11 met", status: { label: "100%", tone: "mint" }, bar: 100 },
        { id: "02", title: "Dispensing and checking", meta: "12 of 13 met", status: { label: "92%", tone: "mint" }, bar: 92 },
        { id: "03", title: "Documentation", meta: "7 of 9 met", status: { label: "2 gaps", tone: "peach" }, bar: 78 },
        { id: "04", title: "Staff competency", meta: "9 of 11 met", status: { label: "2 gaps", tone: "peach" }, bar: 82 },
        { id: "05", title: "Patient counselling", meta: "8 of 9 met", status: { label: "1 gap", tone: "lavender" }, bar: 89 },
      ],
      footer: "Each gap becomes an action with an owner and a due date",
    },
  },
  {
    page: "Analytics", eyebrow: "ZeeNovo Assure", title: "See the pattern / before it repeats.", description: "Incident trends by medication, process stage, contributing factor and discovery. The chart and the case sit in the same CQI discussion.", primary: assureDemo, secondary: trial,
    ledger: {
      title: "Incidents by process stage", sub: "Last 90 days", action: "Open in CQI",
      stats: [{ value: "26", label: "Incidents" }, { value: "17", label: "Near misses" }, { value: "2", label: "Repeat patterns" }],
      rows: [
        { id: "", title: "Dispensing", meta: "12 incidents", status: { label: "Repeat", tone: "rose" }, bar: 100 },
        { id: "", title: "Prescription entry", meta: "6 incidents", status: { label: "Repeat", tone: "rose" }, bar: 50 },
        { id: "", title: "Labelling", meta: "4 incidents", status: { label: "Stable", tone: "lavender" }, bar: 33 },
        { id: "", title: "Counselling", meta: "3 incidents", status: { label: "Down", tone: "mint" }, bar: 25 },
        { id: "", title: "Storage", meta: "1 incident", status: { label: "Down", tone: "mint" }, bar: 8 },
      ],
      footer: "Click a stage to see the cases behind it",
    },
  },
  {
    page: "SOPs and training", eyebrow: "ZeeNovo Assure", title: "The current SOP. / The right people. / Proof they read it.", description: "Assign each new version to the staff who use it. See who has signed off, and who is overdue.", primary: assureDemo, secondary: trial,
    ledger: {
      title: "SOP sign-off", sub: "Current versions · 22 staff", action: "Assign SOP",
      stats: [{ value: "38", label: "Current SOPs" }, { value: "94%", label: "Signed off" }, { value: "3", label: "Overdue" }],
      rows: [
        { id: "SOP-014", title: "High-alert medicines · v3", meta: "18 of 22 signed", status: { label: "2 overdue", tone: "peach" }, bar: 82 },
        { id: "SOP-009", title: "Vaccine cold chain · v5", meta: "22 of 22 signed", status: { label: "Complete", tone: "mint" }, bar: 100 },
        { id: "SOP-021", title: "Opioid agonist therapy · v2", meta: "9 of 14 signed", status: { label: "1 overdue", tone: "peach" }, bar: 64 },
        { id: "SOP-003", title: "Compounding hygiene · v4", meta: "11 of 11 signed", status: { label: "Complete", tone: "mint" }, bar: 100 },
        { id: "SOP-017", title: "Incident reporting · v2", meta: "20 of 22 signed", status: { label: "Due Friday", tone: "lavender" }, bar: 91 },
      ],
      footer: "Every acknowledgement is dated and kept",
    },
  },
];

export const statementPages: StatementPage[] = [
  {
    page: "Platform overview", eyebrow: "Platform", title: "One platform, / and how it fits your pharmacy.", description: "What ZeeNovo replaces, the content we keep current, the systems it works alongside and the rollout from day one.", primary: demo, secondary: trial,
    proof: [
      { figure: "1 login", text: "Clinical, Assure and Magistral share one sign-in." },
      { figure: "5 roles", text: "Owner to Assistant, with unlimited users." },
      { figure: "1 record", text: "Every product reads the same patients and services." },
      { figure: "0 upkeep", text: "Question trees, medicines and SOP templates maintained for you." },
    ],
  },
  {
    page: "Why ZeeNovo", eyebrow: "Why ZeeNovo", title: "Replace four tools / with one platform.", description: "Most pharmacies run clinical services on a booking app, a fax machine, spreadsheets and a paper binder. ZeeNovo replaces them and removes the re-entry between them.", primary: demo, secondary: trial,
    proof: [
      { figure: "Booking app", text: "Online booking on your own website and calendar." },
      { figure: "Fax machine", text: "Physician fax sent from the visit record." },
      { figure: "Spreadsheets", text: "Follow-ups and revenue reported from the work done." },
      { figure: "Paper binder", text: "Incidents, CQI and SOP sign-off kept in Assure." },
    ],
  },
  {
    page: "Integrations", eyebrow: "Platform", title: "Works alongside / your pharmacy system.", description: "ZeeNovo doesn't replace your pharmacy management system. It imports the data it needs and sends out what physicians and patients need.", primary: demo, secondary: trial,
    proof: [
      { figure: "CSV", text: "Patients imported from your pharmacy system's export." },
      { figure: "PDF", text: "Kroll medication history imported for MedsCheck." },
      { figure: "Fax", text: "Assessments and prescriptions sent to physicians." },
      { figure: "Email", text: "Reminders and follow-ups sent to patients." },
    ],
  },
  {
    page: "Switching", eyebrow: "Platform", title: "Live on day one. / Fully running in a month.", description: "Most pharmacies are set up in under a day. Below is the standard rollout from first login to first month.", primary: trial, secondary: demo,
    proof: [
      { figure: "Day one", text: "Patients imported, services on, team added." },
      { figure: "Week one", text: "Website published and first physician fax sent." },
      { figure: "Month one", text: "Follow-ups, CQI and SOP sign-off running." },
      { figure: "9 to 6 ET", text: "Setup guided by the ZeeNovo team, Monday to Friday." },
    ],
  },
];

export const personaPages: PersonaPage[] = [
  {
    page: "Independent pharmacies", eyebrow: "Independent pharmacies", title: "Big pharmacy tools, / for a pharmacy with / one front door.", description: "Online and voice booking, guided clinical services, automated follow-up and a safety program. No per-user fees. No IT project. Set up in about a day.", primary: demo, secondary: trial,
    person: people.independent, tint: "sky",
    points: ["Booking on your own website, day and night", "Guided visits with records written for you", "Follow-ups that come back only when flagged"],
    card: { label: "Northfield Pharmacy", title: "Today", rows: [{ value: "14", text: "visits booked online" }, { value: "6", text: "vaccines given" }, { value: "3", text: "follow-ups to review" }] },
  },
  {
    page: "Pharmacy owners", eyebrow: "Pharmacy owners", title: "Clinical revenue / you can see, and grow.", description: "Estimated revenue by service and pharmacist, staff productivity and open safety actions, reported from the visits and records your team already completes in ZeeNovo.", primary: demo, secondary: { label: "See Pricing", href: "/pricing" },
    person: people.clinical, tint: "peach",
    points: ["Estimated revenue by service and pharmacist", "Staff productivity without extra reporting", "Open safety actions in one view"],
    card: { label: "Estimated clinical revenue", title: "This month", rows: [{ value: "$6,240", text: "minor ailments" }, { value: "$3,180", text: "vaccinations" }, { value: "$1,420", text: "medication reviews" }] },
  },
  {
    page: "Pharmacists", eyebrow: "Pharmacists", title: "More time with the patient. / Less with the form.", description: "Guided screening, red flags where you decide, and documents generated from the visit. Every clinical decision stays with you.", primary: demo, secondary: { label: "See Minor Ailments", href: "/products/clinical/minor-ailments" },
    person: people.minor, tint: "lavender",
    points: ["Screening answered before the patient arrives", "Red flags at the point you decide", "Prescription and fax generated from the visit"],
    card: { label: "Next visit · 10:30", title: "Allergic rhinitis", rows: [{ icon: "check", text: "Screening answered online" }, { icon: "check", text: "No red flags" }, { value: "2", text: "saved directions ready" }] },
  },
  {
    page: "Patients", eyebrow: "Patients", title: "Your pharmacy, open / for booking any time.", description: "Book a minor ailment visit or vaccine, request a refill and get reminders, with the pharmacy you already use.", primary: { label: "Find a Pharmacy", href: "https://central.zeenovo.com" }, secondary: { label: "Patient Login", href: "https://patient.zeenovo.com/login" },
    person: people.vaccination, tint: "mint",
    points: ["Book a visit or vaccine in a minute", "Request a refill without calling", "Reminders before the next dose"],
    card: { label: "Booking confirmed", title: "Flu vaccine", rows: [{ icon: "calendar", text: "Thursday, 4:15 pm" }, { icon: "pin", text: "Northfield Pharmacy" }, { icon: "mail", text: "Reminder the day before" }] },
  },
];

const programPins = (name: string) => [
  { x: 52, y: 28, label: "Online booking", side: "right" as const },
  { x: 40, y: 56, label: "Guided clinical visits", side: "left" as const },
  { x: 58, y: 80, label: `Billing PINs for ${name}`, side: "right" as const },
];

export const mapPages: MapPage[] = [
  {
    page: "Ontario", eyebrow: "Ontario · Canada", title: "Built in Ontario, / for Ontario pharmacies.", description: "Minor ailment visits, flu and COVID-19 clinics and MedsCheck reviews, with the correct billing PIN on every visit and safety records ready for your next OCP assessment.", primary: demo, secondary: trial,
    province: "Ontario", status: { label: "Available in Ontario", available: true },
    map: { image: "/assets/provinces-ontario-map-clean.svg", width: 291, height: 300 },
    pins: [
      { x: 44, y: 30, label: "Minor ailments", side: "left" },
      { x: 66, y: 58, label: "MedsCheck forms", side: "right" },
      { x: 78, y: 84, label: "OCP-ready records", side: "right" },
    ],
  },
  {
    page: "Alberta", eyebrow: "Alberta · Canada", title: "ZeeNovo for / Alberta pharmacies.", description: "Online booking, guided clinical visits, vaccine records, physician fax and follow-up, with billing PINs and services set up for Alberta.", primary: demo, secondary: trial,
    province: "Alberta", status: { label: "Ask about availability", available: false }, map: { slug: "alberta" }, pins: programPins("Alberta"),
  },
  {
    page: "British Columbia", eyebrow: "British Columbia · Canada", title: "ZeeNovo for British / Columbia pharmacies.", description: "Online booking, guided clinical visits, vaccine records, physician fax and follow-up, with billing PINs and services set up for British Columbia.", primary: demo, secondary: trial,
    province: "British Columbia", status: { label: "Ask about availability", available: false }, map: { slug: "british-columbia" },
    pins: [
      { x: 30, y: 30, label: "Online booking", side: "left" },
      { x: 50, y: 52, label: "Guided clinical visits", side: "right" },
      { x: 72, y: 76, label: "Billing PINs for BC", side: "left" },
    ],
  },
  {
    page: "Nova Scotia", eyebrow: "Nova Scotia · Canada", title: "ZeeNovo for / Nova Scotia pharmacies.", description: "Online booking, guided clinical visits, vaccine records, physician fax and follow-up, with billing PINs and services set up for Nova Scotia.", primary: demo, secondary: trial,
    province: "Nova Scotia", status: { label: "Ask about availability", available: false }, map: { slug: "nova-scotia" },
    pins: [
      { x: 30, y: 62, label: "Online booking", side: "left" },
      { x: 56, y: 44, label: "Guided clinical visits", side: "right" },
      { x: 80, y: 24, label: "Billing PINs for Nova Scotia", side: "left" },
    ],
  },
];

export const libraryPages: LibraryPage[] = [
  {
    page: "Guides", eyebrow: "Resources", title: "Guides", description: "Step-by-step setup and program guides.", primary: { label: "Book a Demo", href: "/book-a-demo" },
    search: "Search guides", filters: ["All", "Getting started", "Clinical", "Assure", "Sites"],
    featured: { tag: "Getting started", title: "Set up your pharmacy", text: "Services, team and calendar, in order. The first thing to do after you sign in.", meta: "13 guides · start here", action: "Read the guide", icon: "guide" },
  },
  {
    page: "Blog", eyebrow: "Resources", title: "The ZeeNovo blog", description: "Practice, policy and product, for Canadian pharmacy teams.", primary: { label: "Book a Demo", href: "/book-a-demo" },
    search: "Search articles", filters: ["All", "Clinical practice", "Patient safety", "Provincial programs", "Pharmacy business", "Product"],
    featured: { tag: "Clinical practice", title: "Follow-up by exception: call only the patients who need it", text: "Why the call list never ends, and how secure-link follow-ups bring back only the patients who need a pharmacist.", meta: "ZeeNovo Team · 25 Nov 2026 · 6 min read", action: "Read the article", icon: "article" },
  },
  {
    page: "Case studies", eyebrow: "Resources", title: "Case studies", description: "How Ontario pharmacies run on ZeeNovo: where each started, what changed and the measured result.", primary: { label: "Book a Demo", href: "/book-a-demo" },
    search: "Search case studies", filters: ["All", "Clinical", "Vaccinations", "Website", "New store"],
    featured: { tag: "Ontario · Clinical and vaccinations", title: "MapleMeds Pharmacies", text: "Minor ailment and immunization programs on ZeeNovo Clinical, with vaccine autofill and automated dose reminders across stores.", meta: "Multi-store · Ontario", action: "Read the case study", icon: "case" },
  },
  {
    page: "Changelog", eyebrow: "Resources", title: "Changelog", description: "New features and improvements, newest first.", primary: { label: "Book a Demo", href: "/book-a-demo" },
    search: "Search updates", filters: ["All", "Clinical", "Assure", "Magistral", "Sites", "Patient Portal"],
    featured: { tag: "Clinical · Early access", title: "MedsCheck with Ontario forms filled in", text: "Annual, Follow-up, Diabetes and At Home reviews, with the Ontario forms filled in from what you recorded.", meta: "Latest release", action: "See what's new", icon: "release" },
  },
];

export const companyPages: CompanyPage[] = [
  {
    page: "About", eyebrow: "About", title: "Pharmacy software built by a / practising pharmacist-owner.", description: "ZeeNovo puts clinical services, safety records and compounding in one system, so pharmacists spend their time on patients.", primary: demo, secondary: { label: "Contact Us", href: "/company/contact" },
    tiles: [
      { kind: "photo", ...people.followup, caption: "Founded behind the counter" },
      { kind: "statement", label: "Why we started", text: "Booking, documentation, physician fax, follow-up and inspection records, kept in one place." },
      { kind: "list", label: "What we build", items: ["Clinical services", "Safety program", "Compounding records", "Pharmacy websites"] },
    ],
  },
  {
    page: "Company", eyebrow: "Company", title: "ZeeNovo Health.", description: "Clinical, safety and compounding software for Canadian community pharmacies, founded by a practising Ontario pharmacist.", primary: demo, secondary: { label: "Contact Us", href: "/company/contact" },
    tiles: [
      { kind: "statement", label: "Who we serve", text: "Canadian community pharmacies, from one front door to a whole network." },
      { kind: "photo", ...people.independent, caption: "Built with pharmacy teams" },
      { kind: "list", label: "What we make", items: ["ZeeNovo Clinical", "ZeeNovo Assure", "ZeeNovo Magistral", "ZeeNovo Sites"] },
    ],
  },
  {
    page: "Security", eyebrow: "Trust", title: "How ZeeNovo protects / patient information.", description: "Your pharmacy is the custodian of its patients' health information. ZeeNovo processes it on your behalf. This page lists the controls in place and the ones in progress.", primary: { label: "Contact Us", href: "/company/contact" }, secondary: demo,
    tiles: [
      { kind: "list", label: "Privacy laws", items: ["PHIPA", "PIPEDA", "Provincial privacy laws"] },
      { kind: "statement", label: "Your data", text: "Your pharmacy owns its data. At contract end it is returned or deleted as agreed." },
      { kind: "list", label: "On every record", items: ["Scoped to your pharmacy", "Changes logged", "Role-based access"] },
    ],
  },
];

export type GroupKey = "products" | "clinical" | "assure" | "platform" | "solutions" | "provinces" | "resources" | "company";

export const groups: { key: GroupKey; label: string; idea: string; detail: string; appliesTo: string[] }[] = [
  { key: "products", label: "Products", idea: "Product stage", detail: "Centred headline with the product's own app screen rising from the bottom of the hero and running off it. The product is the hero, not a person.", appliesTo: ["Clinical", "Assure", "Magistral", "Sites", "Patient Portal", "Voice Booking", "ZeeNovo Central", "ZeeNovo Enterprise"] },
  { key: "clinical", label: "Clinical modules", idea: "Visit timeline", detail: "Copy on the left; on the right, one patient's visit step by step, the way this module runs it, with the progress line filling as the steps arrive. Calm white panel with a mint wash.", appliesTo: ["Minor Ailments", "Vaccinations and Injections", "Follow-up and Reminders", "Prescription Requests", "Medication Review", "Point-of-Care Testing", "Appointments", "Documentation and Fax", "Forms Library"] },
  { key: "assure", label: "Assure modules", idea: "Evidence ledger", detail: "The one dark hero on the site, for the safety and inspection side. The record itself sits on the right as a ledger with counts and status pills.", appliesTo: ["Incident Reporting", "Self-Assessment", "Analytics", "SOPs and Staff Training"] },
  { key: "platform", label: "About the platform", idea: "Editorial statement", detail: "No imagery. An oversized headline, the description and actions on one line, and a strip of four proof points across the bottom.", appliesTo: ["Platform Overview", "Why ZeeNovo", "Clinical Content We Maintain", "Integrations", "Switching to ZeeNovo"] },
  { key: "solutions", label: "Solutions", idea: "Persona portrait", detail: "Mirrored layout: the person the page is for in a tinted portrait panel on the left, with a card from their day. On the right, what changes for them.", appliesTo: ["Independent Pharmacies", "Pharmacy Owners", "Pharmacists", "Patients", "Inspection Readiness", "Multi-Location Groups"] },
  { key: "provinces", label: "Provinces", idea: "Map with programs", detail: "The province on map paper, with the programs set up for it pinned to the map, and an availability chip by the headline.", appliesTo: ["Ontario", "British Columbia", "Nova Scotia", "Manitoba", "Alberta", "Saskatchewan", "New Brunswick"] },
  { key: "resources", label: "Resources", idea: "Library header", detail: "A compact, useful header: title, search and categories on the left, the featured piece on the right. Gets readers to content faster.", appliesTo: ["Blog", "Guides", "Case Studies", "Changelog", "Roadmap"] },
  { key: "company", label: "Company", idea: "Centred and human", detail: "Warm, centred type with three tiles below: a person, a statement and a short list. Same tiles carry the trust pages.", appliesTo: ["About", "Company", "Security and Privacy", "Trust and legal pages"] },
];
