import type { PageSeed } from "./pages";
import type { FeatureIndexBlock } from "./legacy/types";
import { toBlock, type Seeders } from "./transform";

const faqContact = { prompt: "Have a question that is not here? Ask our team.", contact: { label: "Contact us", href: "/company/contact" } };

const clinicalFeatures: FeatureIndexBlock = {
  type: "featureIndex",
  eyebrow: "All features",
  title: "Every Clinical feature, / in one place.",
  side: "Five areas of the visit itself. Each one opens to show the features behind it.",
  groups: [
    { title: "Assessment", ids: ["adaptiveAssessment", "provinceLogic", "preVisitQuestionnaire", "conditionLibrary"], text: "Screening that adapts to every answer, the patient's sex and your province's list of conditions." },
    { title: "Safety", ids: ["redFlags", "healthFlags", "guidedTreatment"], text: "Red flags, health flags and referral criteria, shown at the moment the pharmacist decides." },
    { title: "Prescribing", ids: ["medicineSig", "multiSig", "customDrug", "selfCare", "rxRequests"], text: "Saved directions for each condition. The pharmacist confirms or changes every one." },
    { title: "Scheduling", ids: ["calendar", "walkIn", "waitlist", "groupBooking", "holidays"], text: "Walk-ins, booked visits, waitlists and group bookings on one calendar, with holidays blocked out." },
    { title: "Bookings", ids: ["bulkServices", "serviceLinks", "bookingSource", "csvImport"], text: "Choose which services patients can book online, and see where each booking came from." },
    { title: "Follow-up", ids: ["autoFollowup", "followupTracking", "followupScheduling", "doseReminders"], text: "Follow-ups and dose reminders go out automatically. Only flagged answers reach a pharmacist." },
    { title: "Patient record", ids: ["familyDoctor", "prm", "autofillPrefs", "medicationReview"], text: "Family physician, preferences and visit history, captured once and reused at every visit." },
    { title: "Documentation", ids: ["autoDocs", "efax", "storage", "auditRecords"], text: "Prescription, assessment and physician notification PDFs, written as the visit happens." },
    { title: "Revenue and billing", ids: ["billingPins", "revenueView", "ownClaims"], text: "The billing PIN on every visit, and estimated revenue by service and by pharmacist." },
    { title: "Team", ids: ["unlimitedUsers", "quickSetup", "staffSignIn", "rolePermissions", "dutyPin"], text: "Unlimited users, each with their own login and role permissions, set up in a day." },
  ],
  split: true,
  second: { eyebrow: "After the visit", title: "Follow-up, records / and billing.", side: "Five areas that carry each visit forward, on the same patient record." },
  wording: {
    medicineSig: "Pick the medicine and directions from your pharmacy's saved presets. You confirm or change every step.",
    rxRequests: "New, refill, renewal and transfer requests arrive in one queue, each with a clear status.",
    customDrug: "Choose any medicine and directions when your saved presets don't fit the patient.",
  },
};

const minorAilmentsFeatures: FeatureIndexBlock = {
  type: "featureIndex",
  eyebrow: "Prescribing support",
  title: "Your directions, / your decision.",
  side: "Saved directions follow the assessment. The pharmacist confirms or changes every one.",
  groups: [{ title: "Minor ailments", ids: ["medicineSig", "customDrug", "selfCare", "healthFlags", "autoFollowup"] }],
  wording: {
    medicineSig: "Pick the medicine and directions from your pharmacy's saved presets. You confirm or change every step.",
    customDrug: "Choose any medicine and directions when your saved presets don't fit the patient.",
  },
};

const independentFeatures: FeatureIndexBlock = {
  type: "featureIndex",
  eyebrow: "Features",
  title: "What an independent / pharmacy gets.",
  side: "Choose an area to see what ZeeNovo does there.",
  groups: [
    { title: "Automation", ids: ["autoFollowup", "doseReminders", "autoDocs", "efax"], text: "Follow-up, reminders, documents and fax, handled without staff time." },
    { title: "Storefront", ids: ["siteDesign", "liveBooking", "voiceBooking", "serviceLinks", "groupBooking", "waitlist"], text: "A website and online booking of your own." },
    { title: "Clinical services", ids: ["conditionLibrary", "adaptiveAssessment", "redFlags", "medicineSig", "vaccinePrograms"], text: "Guided visits for minor ailments and vaccines." },
    { title: "No IT project", ids: ["quickSetup", "csvImport", "unlimitedUsers", "siteIncluded"], text: "Set up in a day, with no per-seat fees." },
    { title: "Safety program", ids: ["incidentCapture", "cqi", "selfAssessment", "sop"], text: "Incidents, CQI, self-assessment and SOPs in the same place." },
  ],
  wording: {
    conditionLibrary: "28 minor ailments, shown according to your province's list.",
    adaptiveAssessment: "Guided screening. The next question follows from the last answer.",
    redFlags: "Red flags at the point of decision, with referral criteria shown.",
    medicineSig: "Saved directions for each condition, for the pharmacist to confirm.",
    vaccinePrograms: "Flu, COVID-19 and other vaccines, each with its own booking and documentation.",
    unlimitedUsers: "Every team member has their own login. No per-seat fees.",
    sop: "SOPs assigned by version, with staff sign-off recorded.",
  },
};

const incidentFeatures: FeatureIndexBlock = {
  type: "featureIndex",
  eyebrow: "Case management",
  title: "From the report / to the fix.",
  side: "Each incident is analysed, assigned and closed in the same place.",
  groups: [{ title: "Incident reporting", ids: ["rca", "contributingFactors", "caseManagement", "actionPlans", "deidentify"] }],
};

async function clinicalPage(seeders: Seeders): Promise<PageSeed> {
  const { media } = seeders;
  return {
    title: "Clinical",
    path: "/products/clinical",
    template: "default",
    gutter: 56,
    meta: {
      title: "ZeeNovo Clinical | Pharmacy clinical services software",
      description: "Minor ailments, vaccines, injections and prescription requests on one record, with physician fax, automated follow-up and billing PINs.",
    },
    layout: [
      {
        blockType: "clinicalHero",
        eyebrow: "From product to platform",
        title: "Every clinical service, / end-to-end workflow.",
        description: "Minor ailments, vaccinations, injections and point-of-care testing on one calendar. Guided screening, generated documents, physician fax and automated follow-up. The pharmacist makes every decision.",
        primary: { label: "Book a Clinical Demo", href: "/book-a-demo" },
        secondary: { label: "Start Free Trial", href: "https://auth.zeenovo.com/signup" },
        person: await media("/assets/clinical/hero-pharmacist.png", "Pharmacist reviewing a clinical assessment"),
      },
      {
        blockType: "clinicalServices",
        eyebrow: "Clinical Services",
        title: "Six services. / One structured workflow.",
        side: "Intake, assessment, documentation and billing work the same way for every service.",
        services: [
          { title: "Minor Ailments", icon: "minorAilments", tone: "purple" },
          { title: "Vaccinations", icon: "vaccination", tone: "lavender" },
          { title: "Injections", icon: "injection", tone: "peach" },
          { title: "Prescription Requests", icon: "prescription", tone: "aqua" },
          { title: "Medication Review", icon: "review", tone: "purple", badge: "Early access" },
          { title: "Point-of-Care Testing", icon: "testing", tone: "peach", badge: "Early access" },
        ],
      },
      {
        blockType: "clinicalMinorAilments",
        eyebrow: "Minor Ailments",
        title: "28 conditions, / one consistent assessment.",
        side: "Screening follows your province's list. Red flags, outcome, prescription and physician notification sit on one record.",
        photo: await media("/assets/clinical/minor-editorial.png", "Medication and a glass of water during a clinical consultation"),
        conditions: [
          { title: "Acne", icon: "acne" },
          { title: "Contact dermatitis", icon: "contact" },
          { title: "Dandruff", icon: "dandruff" },
          { title: "Diaper rash", icon: "diaper" },
          { title: "Eczema", icon: "eczema" },
          { title: "Minor skin infections", icon: "infection" },
          { title: "Ringworm", icon: "ringworm" },
          { title: "Skin conditions", icon: "skin" },
        ],
        action: { label: "See all", href: "/products/clinical/minor-ailments" },
      },
      {
        blockType: "clinicalMoreServices",
        eyebrow: "More Clinical Services",
        title: "One system. More services.",
        vaccinations: {
          title: "Vaccinations",
          text: "Flu, COVID-19 and other vaccines, with Quick Complete for public immunization and automatic dose reminders.",
          vaccines: [
            { title: "COVID-19 Vaccine", icon: "covid" },
            { title: "Flu Vaccine", icon: "syringe" },
            { title: "Other Vaccines", icon: "syringe" },
          ],
          person: await media("/assets/clinical/vaccination-pharmacist.png", "Pharmacist working on a laptop"),
        },
        prescriptions: {
          title: "Prescriptions",
          text: "New, refill, renewal and transfer requests in one queue.",
          requests: [
            { title: "Refill Prescription", detail: "Most requested", icon: "rxRefill" },
            { title: "New Prescription", detail: "Open workflow", icon: "rxNew" },
            { title: "Renew Prescription", detail: "Open workflow", icon: "rxRepeat" },
            { title: "Transfer Prescription", detail: "Open workflow", icon: "rxTransfer" },
          ],
        },
        appointments: {
          title: "Appointments",
          text: "Walk-ins, scheduled visits, waitlists and group bookings on one calendar.",
          features: [
            { title: "Walk-in Patient Intake", icon: "intake" },
            { title: "Customizable Calendar", icon: "calendar" },
            { title: "Waitlist", icon: "waitlist" },
            { title: "Group Bookings", icon: "group" },
          ],
        },
      },
      {
        blockType: "clinicalWorkflow",
        eyebrow: "Clinical Workflow",
        title: "Risk shown at the / point of decision.",
        description: "Questionnaires, health flags and province-specific logic work together so each consultation moves forward with context.",
        rows: [
          { title: "Adaptive screening", text: "Questions branch on each answer, the patient's sex and your province's list.", icon: "assessment" },
          { title: "Clinical safeguards", text: "Health flags, red flags with referral criteria, and stop flags that end the visit and record why.", icon: "safeguards" },
          { title: "Saved directions", text: "Pick the medicine and directions from your pharmacy's presets. You confirm or change every step.", icon: "steps" },
        ],
      },
      {
        blockType: "clinicalAfterAssessment",
        eyebrow: "After the Assessment",
        title: "Documents and fax, / done before the patient leaves.",
        patients: {
          title: "Patient Management",
          text: "Family physician on file, visit history and dose reminders on one record.",
          chips: [
            { title: "Patient Relationship Management", icon: "chipRelationship" },
            { title: "Follow-up Scheduling", icon: "chipFollowup" },
            { title: "Additional Dose Reminders", icon: "chipDose" },
            { title: "Autofill Preferences", icon: "chipAutofill" },
          ],
          image: await media("/assets/clinical/patient-reminders.svg", "Dose reminders for two patients"),
        },
        documentation: {
          title: "Documentation",
          text: "Prescription, assessment and physician notification PDFs, generated from the visit and faxed with status tracking.",
          chips: [
            { title: "Automated Clinical Documentation", icon: "chipDocument" },
            { title: "Built-in eFax Integration", icon: "chipEfax" },
            { title: "Compliant Storage", icon: "chipStorage" },
            { title: "Audit-Ready Records", icon: "chipAudit" },
          ],
        },
      },
      {
        blockType: "clinicalFollowup",
        eyebrow: "Clinical Follow-up",
        title: "Follow-up by exception.",
        description: "Follow-ups go out and retry on their own, all automatically. Only the cases that need a pharmacist are flagged.",
        rows: [
          { title: "Triggered by the service", text: "Each service sends its own follow-up automatically, by secure email link, on its own schedule.", icon: "plan" },
          { title: "Up to three attempts", text: "If the patient doesn't answer, ZeeNovo sends it again, up to three attempts.", icon: "progress" },
          { title: "Flagged for pharmacist review", text: "Answers that need a pharmacist are flagged. Every outcome is recorded on the original visit.", icon: "outcomes" },
        ],
      },
      {
        blockType: "clinicalConnected",
        eyebrow: "One Connected Clinical Workflow",
        title: "Booking, intake, assessment, / documentation, communication and / follow-up on one record.",
        steps: [
          { title: "Booking", icon: "booking" },
          { title: "Intake", icon: "intake" },
          { title: "Assessment", icon: "assessment" },
          { title: "Documentation", icon: "documentation" },
          { title: "Communication", icon: "communication" },
          { title: "Patient Directed Follow-up", icon: "followup" },
        ],
      },
      await toBlock(clinicalFeatures, seeders),
      {
        blockType: "callout",
        eyebrow: "Coming soon",
        title: "The paperwork beyond / the counter.",
        text: "Daily operational records that sit outside the clinical visit, signed and kept in ZeeNovo.",
        chips: ["Fridge temperature log", "OAT dosing roster", "Compliance pack schedules", "Narcotic destruction, loss and theft forms"],
        tone: "lavender",
        action: { label: "See the Roadmap", href: "/resources/roadmap" },
      },
      {
        blockType: "cards",
        eyebrow: "What it does not do",
        title: "Clear limits.",
        items: [
          { title: "No Diagnosis or Prescribing", text: "It doesn't diagnose, prescribe or recommend treatment. The pharmacist decides.", icon: "pharmacist" },
          { title: "No Claim Submission", text: "It doesn't submit claims to OHIP, ODB or other payers.", icon: "revenue" },
          { title: "No Live PMS Connection", text: "It doesn't connect live to your pharmacy management system.", icon: "noIt" },
          { title: "No Immunization Reporting", text: "It doesn't report immunizations to Panorama or COVaxON.", icon: "vaccination" },
        ],
      },
      {
        blockType: "faq",
        eyebrow: "FAQ",
        title: "Common questions.",
        ...faqContact,
        items: [
          { q: "Who makes the clinical decision?", a: "The pharmacist, always. ZeeNovo guides the screening, shows the information you need and records your decision. It doesn't diagnose or prescribe." },
          { q: "Can walk-ins and booked visits share the calendar?", a: "Yes. Walk-ins join the same queue as online bookings." },
          { q: "Does ZeeNovo submit claims to OHIP or ODB?", a: "No. ZeeNovo shows the correct billing PIN for each visit, and you submit the claim through your pharmacy system." },
          { q: "Does it connect to Kroll or our pharmacy system?", a: "ZeeNovo isn't connected to your pharmacy management system. For medication reviews, you can import a Kroll medication history PDF (early access)." },
          { q: "How do patients get follow-up questions?", a: "By secure email link. SMS is used only for sign-in codes and appointment status." },
          { q: "Is ZeeNovo available in French?", a: "The interface is in English today." },
        ],
      },
      {
        blockType: "cta",
        eyebrow: "Built for clinical care",
        title: "Deliver more clinical services / without adding admin.",
        action: { label: "Book a Clinical Demo", href: "/book-a-demo" },
      },
    ],
  };
}

async function minorAilmentsPage(seeders: Seeders): Promise<PageSeed> {
  const { media } = seeders;
  return {
    title: "Minor ailments",
    path: "/products/clinical/minor-ailments",
    template: "default",
    meta: {
      title: "Minor ailments software for pharmacists | ZeeNovo",
      description: "Guided minor ailment assessments with red flags, stop criteria, saved directions, prescription PDFs, physician fax and automated follow-up.",
    },
    layout: [
      {
        blockType: "minorAilmentsHero",
        eyebrow: "ZeeNovo Clinical",
        title: "Structured minor ailment visits. / Fully documented.",
        description: "Screening that branches on every answer, red flags at the decision point, and a complete record with physician notification before the patient leaves.",
        primary: { label: "See a Minor Ailment Visit", href: "#minor-capabilities" },
        secondary: { label: "Book a Demo", href: "/book-a-demo" },
        person: await media("/assets/minor-ailments/hero-woman.png", "Pharmacist reviewing a clinical consultation"),
      },
      {
        blockType: "minorAilmentsCapabilities",
        eyebrow: "Minor Ailments",
        title: "One guided visit. / Intake to follow-up.",
        side: "The workflow supports the pharmacist without taking the clinical decision away.",
        cards: [
          { title: "Intake", text: "Screening answered at booking or captured at the counter.", icon: "intake" },
          { title: "Safety", text: "Red flags with referral criteria. Stop flags end visits that shouldn't continue.", icon: "safety" },
          { title: "Decision", text: "Prescribed, not prescribed or referred, using your saved directions.", icon: "treatment" },
          { title: "Record and follow up", text: "PDFs faxed from the visit. Only flagged follow-ups come back.", icon: "record" },
        ],
      },
      {
        blockType: "minorAilmentsConditions",
        eyebrow: "Supported Conditions",
        title: "Twenty-eight ailments, / one consistent way of working.",
        side: "Each province sets its own list. ZeeNovo shows only the conditions your pharmacists can assess, and you choose which ones patients can book online.",
        groups: [
          {
            title: "Skin and dermatology",
            conditions: [
              { title: "Acne", icon: "acne" },
              { title: "Contact dermatitis", icon: "contact" },
              { title: "Diaper rash", icon: "diaper" },
              { title: "Dandruff", icon: "dandruff" },
              { title: "Minor skin infections", icon: "infection" },
              { title: "Eczema", icon: "eczema" },
              { title: "Ringworm", icon: "ringworm" },
              { title: "Skin conditions", icon: "skin" },
            ],
          },
          {
            title: "Infections and parasitic",
            conditions: [
              { title: "Cold sores", icon: "coldSores" },
              { title: "Shingles (mild)", icon: "shingles" },
              { title: "Insect bites", icon: "insectBites" },
              { title: "Impetigo", icon: "impetigo" },
              { title: "Scabies", icon: "scabies" },
              { title: "Pinworms", icon: "pinworms" },
            ],
          },
          {
            title: "Digestive and GI",
            conditions: [
              { title: "Gastroesophageal reflux", icon: "reflux" },
              { title: "Heartburn", icon: "heartburn" },
              { title: "Hemorrhoids", icon: "hemorrhoids" },
              { title: "Oral aphthous ulcers", icon: "oralUlcers" },
              { title: "Nausea and vomiting", icon: "nausea" },
            ],
          },
          {
            title: "Pain and musculoskeletal",
            conditions: [
              { title: "Minor musculoskeletal pain", icon: "musculoskeletal" },
              { title: "Menstrual cramps", icon: "cramps" },
              { title: "Headache", icon: "headache" },
            ],
          },
          {
            title: "Respiratory and ENT",
            conditions: [
              { title: "Allergic rhinitis", icon: "rhinitis" },
              { title: "Sinusitis (mild)", icon: "sinusitis" },
              { title: "Conjunctivitis", icon: "conjunctivitis" },
            ],
          },
          {
            title: "Women's and urinary health",
            conditions: [
              { title: "Uncomplicated urinary tract infections", icon: "uti" },
              { title: "Vaginal candidiasis", icon: "candidiasis" },
            ],
          },
          { title: "Oral health", conditions: [{ title: "Oral candidiasis", icon: "oralCandidiasis" }] },
        ],
      },
      {
        blockType: "minorAilmentsAssessment",
        eyebrow: "Guided Assessment",
        title: "The right question, / at the right point.",
        description: "Patient details, screening, safety checks and treatment stay in one clinical path.",
        rows: [
          { title: "Adaptive questions", text: "Each answer decides the next question.", icon: "province" },
          { title: "Red flags in context", text: "Referral criteria appear at the step where you decide.", icon: "redFlag" },
          { title: "Pharmacist controlled", text: "Reference notes support your judgement. They don't replace it.", icon: "pharmacist" },
        ],
      },
      {
        blockType: "wave",
        tag: "One record",
        title: "Every step on the / same visit record.",
        description: "Booking, assessment, documentation, physician communication and follow-up share one record. Nothing is entered twice.",
        items: [
          { label: "Booking & intake", icon: "shield" },
          { label: "Assessment", icon: "calendarStar" },
          { label: "Documentation", icon: "chartStar" },
          { label: "Communication", icon: "grid" },
          { label: "Follow-up", icon: "globe" },
        ],
      },
      {
        blockType: "minorAilmentsAfterVisit",
        eyebrow: "After the Visit",
        title: "Follow-up without / another call list.",
        side: "Physician communication and follow-up are prepared from the same consultation record.",
        physician: {
          eyebrow: "Family Physician",
          title: "Keep the physician in the loop.",
          text: "Look up the family physician once and reuse their details for every visit and fax.",
        },
        followup: {
          eyebrow: "Follow-up",
          title: "Only return when care needs you.",
          text: "Patients report symptoms, adherence and side effects by secure link. Worse, unchanged or side-effect responses are flagged for a pharmacist. Outcomes are recorded on the original assessment.",
        },
      },
      await toBlock(minorAilmentsFeatures, seeders),
      {
        blockType: "faq",
        eyebrow: "FAQ",
        title: "Common questions.",
        ...faqContact,
        items: [
          { q: "Does ZeeNovo tell me what to prescribe?", a: "No. Your pharmacy sets the reference notes and directions, and you choose." },
          { q: "What happens with a red flag?", a: "Referral criteria appear at that step. You can refer at any point, and stop flags end the visit with a reason recorded." },
          { q: "Can a technician start the visit?", a: "Yes. Staff complete intake and mark the visit ready for the pharmacist." },
        ],
      },
    ],
  };
}

async function independentPharmaciesPage(seeders: Seeders): Promise<PageSeed> {
  const { media } = seeders;
  return {
    title: "Independent pharmacies",
    path: "/solutions/independent-pharmacies",
    template: "default",
    meta: {
      title: "Software for independent pharmacies | ZeeNovo",
      description: "Online booking, guided clinical services, automated follow-up and a safety program. Unlimited users, website included, no IT project.",
    },
    layout: [
      {
        blockType: "solutionHero",
        eyebrow: "Independent pharmacies",
        title: "Big pharmacy tools, / for a pharmacy with / one front door.",
        description: "Online and voice booking, guided clinical services, automated follow-up and a safety program. No per-user fees. No IT project. Set up in about a day.",
        primary: { label: "Book a Demo", href: "/book-a-demo" },
        secondary: { label: "Start Free Trial", href: "https://auth.zeenovo.com/signup" },
        person: await media("/assets/independent-pharmacies-hero.png", "Independent pharmacist reviewing a patient record"),
        liveCard: { label: "Live assessment", chip: "Red flag cleared", title: "Allergic rhinitis", itemTitle: "Symptoms", itemText: "3 answers captured" },
        noteCard: { title: "Record ready", text: "Assessment, outcome and physician note." },
      },
      {
        blockType: "reality",
        eyebrow: "The reality",
        title: "The week-to-week reality",
        side: "Independent pharmacy work rarely arrives one role at a time.",
        items: [
          { title: "Clinical time is capped by admin", text: "Booking, documentation, fax and follow-up are done by hand, so fewer funded services get delivered." },
          { title: "Chains have booking and reminders. Most independents don't.", text: "Patients book where booking is easiest." },
          { title: "Manual paperwork erodes service margin", text: "Each assessment adds documentation, a physician fax and a follow-up call." },
        ],
      },
      {
        blockType: "wave",
        tag: "With ZeeNovo",
        title: "How the picture changes",
        description: "ZeeNovo takes on the repeat work, so the team can focus on clinical services.",
        items: [
          { label: "Admin automated", icon: "automation" },
          { label: "Online storefront", icon: "storefront" },
          { label: "Clinical revenue tracked", icon: "revenue" },
          { label: "No IT project", icon: "noIt" },
        ],
      },
      {
        blockType: "independentWeek",
        eyebrow: "A better week",
        title: "Less admin around the care.",
        side: "ZeeNovo runs quietly around the pharmacy’s real work.",
        days: [
          { title: "Services published", text: "Your website lists every service you offer, with live booking.", icon: "dayServices" },
          { title: "Bookings organised", text: "Patients choose the service and time. Walk-ins join the same queue.", icon: "dayBookings" },
          { title: "Visits guided", text: "Screening, red flags and documents are produced during the visit.", icon: "dayVisits" },
          { title: "Follow-ups sent", text: "Email follow-up runs automatically. Only flagged responses return to the team.", icon: "dayFollowups" },
          { title: "Billing ready", text: "The billing PIN for the service, mode and outcome is shown on every visit.", icon: "dayRevenue" },
        ],
      },
      await toBlock(independentFeatures, seeders),
      {
        blockType: "cta",
        eyebrow: "Built for independent pharmacy",
        title: "Keep the independence. / Lose the operational drag.",
        text: "Start with your services, your patients and the systems you already use.",
        action: { label: "Book a Demo", href: "/book-a-demo" },
      },
    ],
  };
}

async function incidentReportingPage(seeders: Seeders): Promise<PageSeed> {
  const { media } = seeders;
  return {
    title: "Incident reporting",
    path: "/products/assure/incident-reporting",
    template: "default",
    gutter: 60,
    meta: {
      title: "Medication incident and near-miss reporting | ZeeNovo Assure",
      description: "Guided incident and near-miss reporting with contributing factors, corrective actions and CQI links. Trends ready for your next meeting.",
    },
    layout: [
      {
        blockType: "incidentHero",
        eyebrow: "ZeeNovo Assure",
        title: "Record the / close call. / Follow it through / to the fix.",
        description: "Guided incident and near-miss reporting, with the learning, the corrective action and the CQI follow-up on one record.",
        primary: { label: "Book an Assure Demo", href: "/book-a-demo" },
        secondary: { label: "Start Free Trial", href: "https://auth.zeenovo.com/signup" },
      },
      {
        blockType: "incidentAnalytics",
        eyebrow: "Analytics",
        title: "Four views your CQI / meeting needs.",
        side: "Every report reaches the dashboard when it is submitted. No spreadsheet in between.",
        trend: { title: "Trend dashboards", text: "Incidents by degree of harm, medication, / process stage and discovery." },
        factors: { title: "Contributing factors", text: "See which human, system and environmental factors repeat." },
        compliance: { title: "Compliance dashboard", text: "Open incidents, overdue SOP sign-offs / and CQI follow-ups." },
        cases: { title: "Case list", text: "Every report with its current status." },
      },
      {
        blockType: "incidentCompliance",
        eyebrow: "What you can see",
        title: "Find where the / process breaks down.",
        side: "Filter incidents by degree of harm, contributing factor, medication, process stage and discovery.",
        list: await media("/assets/incident-reporting-compliance-list.svg", "Incident reporting analytics categories"),
        photo: await media("/assets/incident-reporting-compliance-visual.svg", "Pharmacy care team"),
      },
      {
        blockType: "incidentAfterVisit",
        eyebrow: "Beyond the report",
        title: "Evidence ready for / the CQI meeting.",
        cqi: { title: "Linked to CQI", text: "Attach incidents to a meeting and check progress at the next one." },
        actions: { title: "Corrective actions", text: "Owner, due date and status on every action." },
      },
      {
        blockType: "wave",
        tag: "From data to decision",
        title: "Capture, learn, act, review.",
        description: "Each incident follows the same four steps, from the first report to the change that prevents a repeat.",
        items: [
          { label: "Capture", icon: "collect" },
          { label: "Learn", icon: "detect" },
          { label: "Act", icon: "act" },
          { label: "Review", icon: "chartStar" },
        ],
      },
      await toBlock(incidentFeatures, seeders),
      {
        blockType: "callout",
        eyebrow: "National reporting",
        title: "Submitted to ISMP Canada, / with no extra data entry.",
        text: "Incident data from ZeeNovo Assure goes to ISMP Canada's National Incident Data Repository (NIDR), so your pharmacy contributes to national medication safety learning.",
        tone: "mint",
        action: { label: "Learn About NIDR", href: "https://ismpcanada.ca/resource/nidr/" },
      },
      {
        blockType: "cta",
        eyebrow: "Built for pharmacy safety",
        title: "Report in minutes. / Improve every month.",
        action: { label: "Book an Assure Demo", href: "/book-a-demo" },
      },
    ],
  };
}

export async function productPagesPages(seeders: Seeders): Promise<PageSeed[]> {
  return [await clinicalPage(seeders), await minorAilmentsPage(seeders), await independentPharmaciesPage(seeders), await incidentReportingPage(seeders)];
}
