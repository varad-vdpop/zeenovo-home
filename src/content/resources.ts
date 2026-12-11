// Resources articles with a page of their own: guides, case studies, changelog entries and roadmap items, each at
// /resources/<section>/<slug>. They use the same article page as the blog (components/article/ArticlePage.tsx). Items
// without a page yet stay as plain cards on their section's index.

import type { ArticleSection } from "@/content/article";

export type ResourceSection = "guides" | "case-studies" | "changelog" | "roadmap";

export type ResourceArticle = {
  slug: string;
  /** The card's tag on the index ("Category · Note"); its first part is the category the filters use. */
  tag: string;
  title: string;
  description: string;
  /** The small line under the description, one item per part. */
  byline: string[];
  sections: ArticleSection[];
};

export const resourceSections: Record<ResourceSection, { label: string; more: string; articles: ResourceArticle[] }> = {
  guides: {
    label: "Guides",
    more: "More guides",
    articles: [
      {
        slug: "set-up-your-pharmacy",
        tag: "Getting started",
        title: "Set up your pharmacy",
        description: "The order to set up ZeeNovo in, from your pharmacy details to your first booking, so each step has what it needs.",
        byline: ["ZeeNovo Team", "Getting started", "8 min read"],
        sections: [
          {
            id: "before-you-start",
            title: "Before you start",
            blocks: [
              { type: "p", text: "Setup goes fastest when the details are to hand. Gather these first:" },
              { type: "list", items: [
                "Your pharmacy's name, address, phone, fax and opening hours.",
                "The services you offer, and how long each visit usually takes.",
                "The names and roles of everyone who needs a login.",
                "A CSV export of your patient list from your pharmacy system, if you want to bring patients across.",
              ] },
            ],
          },
          {
            id: "pharmacy-details",
            title: "1. Add your pharmacy details",
            blocks: [
              { type: "p", text: "Start with the pharmacy itself. Its name, address and contact details appear on booking confirmations, generated documents and faxes, so check them before anything else." },
              { type: "p", text: "Set your opening hours here too. Every service's calendar starts from them." },
            ],
          },
          {
            id: "services",
            title: "2. Choose your services",
            blocks: [
              { type: "p", text: "Turn on the services you offer: minor ailments, vaccinations, MedsCheck, point-of-care testing and the rest. For each one, set how long a visit takes and whether patients can book it online." },
              { type: "p", text: "For minor ailments, choose the conditions you assess. Only the conditions you choose can be booked." },
            ],
          },
          {
            id: "calendar",
            title: "3. Set your calendar",
            blocks: [
              { type: "p", text: "Decide who takes which service, and when. A pharmacist who only runs the flu clinic on weekday mornings should only be bookable then." },
              { type: "list", items: [
                "Block out lunch and team meetings so nothing is booked into them.",
                "Leave room for walk-ins on clinic days.",
                "Check a busy day of the week to see that the slots look right.",
              ] },
            ],
          },
          {
            id: "team",
            title: "4. Add your team",
            blocks: [
              { type: "p", text: "Invite each person with their own login and role. Shared logins hide who did what, and the record needs to show who assessed, documented and signed each visit." },
            ],
          },
          {
            id: "billing",
            title: "5. Set your billing PINs",
            blocks: [
              { type: "p", text: "Set the billing PIN for each service, visit mode and outcome. ZeeNovo then shows the right PIN on every completed visit, so claims do not wait on someone looking it up." },
            ],
          },
          {
            id: "patients",
            title: "6. Import your patients",
            blocks: [
              { type: "p", text: "Export your patient list as a CSV from your pharmacy system and import it. ZeeNovo matches the columns to its fields and shows any rows it could not read, so you can fix them before they go in." },
              { type: "p", text: "Booking then finds returning patients straight away, instead of creating a new record for each visit." },
            ],
          },
          {
            id: "first-booking",
            title: "7. Take your first booking",
            blocks: [
              { type: "steps", items: [
                "Book a test appointment yourself, as a patient would.",
                "Open it from the calendar and complete the visit.",
                "Check the confirmation, the record and the billing PIN.",
                "Cancel the test appointment, then share your booking link.",
              ] },
              { type: "p", text: "Once the first service runs end to end, turn on the next." },
            ],
          },
        ],
      },
    ],
  },
  "case-studies": {
    label: "Case Studies",
    more: "More case studies",
    articles: [
      {
        slug: "maplemeds-pharmacies",
        tag: "Ontario · Clinical and vaccinations",
        title: "MapleMeds Pharmacies",
        description: "Minor ailment and immunization programs on ZeeNovo Clinical, with vaccine autofill and automated dose reminders across stores.",
        byline: ["Case study", "Ontario", "Clinical and vaccinations"],
        sections: [
          {
            id: "at-a-glance",
            title: "At a glance",
            blocks: [
              { type: "list", items: [
                "Pharmacy: MapleMeds Pharmacies, Ontario.",
                "Product: ZeeNovo Clinical.",
                "Services: minor ailment assessments and publicly funded immunizations.",
                "Set up across: every MapleMeds store, on one account.",
              ] },
            ],
          },
          {
            id: "the-starting-point",
            title: "The starting point",
            blocks: [
              { type: "p", text: "MapleMeds runs minor ailment assessments and immunization clinics across its stores. Every visit has to end with a complete record, and a dose series only works if patients come back at the right time." },
              { type: "p", text: "In a busy flu season, the same vaccine details were entered visit after visit, and second-dose reminders depended on someone finding the time to make them." },
            ],
          },
          {
            id: "what-they-set-up",
            title: "What they set up",
            blocks: [
              { type: "list", items: [
                "Guided minor ailment assessments, with the conditions each store offers.",
                "Saved vaccine preferences: each season's vaccines and lots, set once.",
                "Automated dose reminders, with a booking link for the next dose.",
                "The same services and settings in every store.",
              ] },
            ],
          },
          {
            id: "a-vaccine-visit",
            title: "How a vaccine visit runs now",
            blocks: [
              { type: "p", text: "The pharmacist opens the appointment, confirms screening and consent, and the vaccine, lot, expiry, route and site fill in from the saved preferences. One click completes the visit and the record." },
              { type: "quote", text: "The details that are the same on every visit are entered once a season, not once a patient." },
            ],
          },
          {
            id: "dose-reminders",
            title: "Second doses without the phone calls",
            blocks: [
              { type: "p", text: "When a series needs another dose, the patient is reminded by email when it is due, with a link to book. The reminder, and whether the patient booked, stay on the record." },
            ],
          },
          {
            id: "what-changed",
            title: "What changed",
            blocks: [
              { type: "list", items: [
                "Vaccine visits are completed in a few clicks, with complete records.",
                "Second-dose reminders go out on time without staff calling.",
                "Every store runs its services the same way.",
              ] },
            ],
          },
        ],
      },
    ],
  },
  changelog: {
    label: "Changelog",
    more: "More updates",
    articles: [
      {
        slug: "medscheck-ontario-forms",
        tag: "Clinical · Early access",
        title: "MedsCheck with Ontario forms filled in",
        description: "Annual, Follow-up, Diabetes and At Home reviews, with the Ontario forms filled in from what you recorded.",
        byline: ["ZeeNovo Clinical", "Early access", "1 Dec 2026"],
        sections: [
          {
            id: "whats-new",
            title: "What's new",
            blocks: [
              { type: "p", text: "ZeeNovo Clinical now runs Ontario MedsCheck reviews from invitation to signed form. The review types covered are:" },
              { type: "list", items: [
                "MedsCheck Annual.",
                "MedsCheck Follow-up.",
                "Diabetes Annual and Diabetes Education follow-up.",
                "MedsCheck at Home.",
              ] },
            ],
          },
          {
            id: "medication-history",
            title: "Import the medication history",
            blocks: [
              { type: "p", text: "Import the patient's Kroll medication history PDF instead of retyping it. Each medicine is matched to Health Canada's Drug Product Database, so the review starts from a complete list." },
            ],
          },
          {
            id: "forms",
            title: "The forms, filled in",
            blocks: [
              { type: "p", text: "Complete the review in ZeeNovo, and the Ontario MedsCheck forms are filled in from what you recorded. Review them, sign, and they are saved to the patient's record." },
            ],
          },
          {
            id: "the-queue",
            title: "Due, invited, booked",
            blocks: [
              { type: "p", text: "A queue shows which patients are due for a review, who has been invited and who has booked. Invitations go out automatically, with a link to book." },
            ],
          },
          {
            id: "availability",
            title: "Availability",
            blocks: [
              { type: "p", text: "MedsCheck is in early access for Ontario pharmacies on ZeeNovo Clinical. Forms are for Ontario MedsCheck today. Ask us to turn it on for your pharmacy." },
            ],
          },
        ],
      },
    ],
  },
  roadmap: {
    label: "Roadmap",
    more: "More on the roadmap",
    articles: [
      {
        slug: "pharmacy-forms-library",
        tag: "Clinical · Coming soon",
        title: "Pharmacy forms library",
        description: "27 national and provincial forms, signed and sent from ZeeNovo.",
        byline: ["ZeeNovo Clinical", "Coming soon", "In development"],
        sections: [
          {
            id: "what-were-building",
            title: "What we're building",
            blocks: [
              { type: "p", text: "A library of 27 national and provincial pharmacy forms you can fill in, sign and send by fax or email from ZeeNovo, pre-filled from the patient record where possible." },
            ],
          },
          {
            id: "why",
            title: "Why",
            blocks: [
              { type: "p", text: "Forms are still printed, filled in by hand, signed, scanned and faxed. Each step takes time, and details already in the patient record are written out again." },
            ],
          },
          {
            id: "how-it-will-work",
            title: "How it will work",
            blocks: [
              { type: "steps", items: [
                "Open the form from the patient's record.",
                "Check the details filled in from the record, and complete the rest.",
                "Sign the form in ZeeNovo.",
                "Send it by fax or email, with a copy kept on the record.",
              ] },
            ],
          },
          {
            id: "early-access",
            title: "Status and early access",
            blocks: [
              { type: "p", text: "The forms library is in development. Pharmacies on ZeeNovo Clinical can ask to join early access and tell us which forms they use most." },
            ],
          },
        ],
      },
    ],
  },
};

export function getResource(section: ResourceSection, slug: string) {
  return resourceSections[section].articles.find((article) => article.slug === slug);
}

/** The index card for each article with a page, linked to it. */
export function resourceCards(section: ResourceSection) {
  return resourceSections[section].articles.map((article) => ({ tag: article.tag, title: article.title, text: article.description, href: `/resources/${section}/${article.slug}` }));
}
