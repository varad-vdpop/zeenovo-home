import type { ProductsGridBlock } from "@/components/blocks/types";
import type { UploadMedia } from "./media";
import type { PageSeed } from "./pages";
import type { Seeders } from "./transform";

const explore = (href: string) => ({ label: "Explore", href });

export async function productsGrid(title: string, media: UploadMedia): Promise<ProductsGridBlock> {
  return {
    blockType: "productsGrid",
    title,
    clinical: {
      title: "ZeeNovo",
      highlight: "Clinical",
      text: "Minor ailments, vaccines and injections, / documented and billed on one record.",
      action: explore("/products/clinical"),
      photo: await media("/assets/ce7190a0-990a-4549-a217-a2f652cd7f77.png", "Smiling pharmacist"),
    },
    assure: {
      title: "ZeeNovo",
      highlight: "Assure",
      text: "Incident reporting, CQI, SOP sign-off and / staff competency in one place.",
      action: explore("/products/assure"),
    },
    magistral: {
      title: "ZeeNovo",
      highlight: "Magistral",
      text: "Non-sterile compounding with formula maths, / signed batch records and lot traceability.",
      action: explore("/products/magistral"),
      status: "Early access",
      photo: await media("/assets/3fc63915-aa87-4ce1-96be-47f646411621.png", "Pharmacist"),
    },
    voice: {
      title: "Voice",
      highlight: "Booking",
      text: "Patients book by speaking. Bookings / go straight into your calendar.",
      action: explore("/products/voice-based-appointment-booking"),
      illustration: await media("/assets/figma-home-phone-clean.svg", "Voice booking mobile interface"),
    },
    sites: {
      title: "ZeeNovo",
      highlight: "Sites & Patient Portal",
      text: "Your pharmacy website with live booking, plus a patient login to manage visits.",
      action: explore("/products/sites"),
    },
    enterprise: {
      title: "ZeeNovo",
      highlight: "Enterprise",
      text: "Branded booking, network dashboards and one inbox for every member pharmacy.",
      action: explore("/solutions/multi-location-groups"),
      status: "Launching soon",
    },
    central: {
      title: "ZeeNovo",
      highlight: "Central",
      text: "Patients find every ZeeNovo pharmacy by location and service, then book.",
      action: explore("/products/zeenovo-central"),
      status: "Launching soon",
    },
  };
}

export async function homePages({ media }: Seeders): Promise<PageSeed[]> {
  return [{
    title: "Home",
    path: "/",
    template: "home",
    meta: {
      title: "ZeeNovo | Clinical, compliance and booking software for Canadian pharmacies",
      description: "Guided clinical workflows, incident reporting, a booking website and patient self-service for Canadian pharmacies. One platform, one login.",
    },
    layout: [
      {
        blockType: "homeHero",
        avatars: [
          await media("/assets/cac421ee-5d43-4240-b5c9-5a6ed59cfccb.png", "Pharmacy customer"),
          await media("/assets/2cc2322b-896e-43a8-b375-aeed4dddb7c2.png", "Pharmacy customer"),
        ],
        proof: "50+ Pharmacies on ZeeNovo",
        title: "Helping Pharmacies / Deliver Better Care,",
        highlight: "Every Day.",
        description: "Online booking, guided clinical visits, automated follow-up and a complete safety program for Canadian pharmacies. Unlimited users. Website included.",
        action: { label: "Start Free Trial", href: "https://auth.zeenovo.com/signup" },
        photo: await media("/assets/80558d82-153c-4dd0-9beb-d782674cbb30.png", "Pharmacist working at a laptop"),
      },
      {
        blockType: "homeLogos",
        title: "TRUSTED BY 50+ PHARMACIES",
        logos: [
          await media("/assets/e3d2a74b-d3fd-4af5-8d54-d80614422951.png", "PharmaChoice"),
          await media("/assets/onpharm-united-logo.png", "OnPharm United"),
          await media("/assets/e3e45e29-b1f2-426c-8147-e4118b024399.png", "Whole Health"),
          await media("/assets/612bc268-3da9-4bdd-826e-5b5445c403d8.png", "Remedy’sRx"),
          await media("/assets/78a23bb4-aa9c-4eb1-af98-11346ae68d4e.png", "IDA"),
        ],
      },
      {
        blockType: "homeResults",
        results: [
          { value: 28, label: "minor ailments supported" },
          { value: 1, prefix: "<", suffix: " day", label: "to set up" },
          { value: 0, word: "Unlimited", label: "users on every plan" },
          { value: 15, suffix: " min", label: "saved per incident report" },
        ],
      },
      await productsGrid("Our Products", media),
      {
        blockType: "homeValues",
        eyebrow: "Why ZeeNovo",
        title: "Built Around Pharmacy Practice.",
        items: [
          { label: "The pharmacist makes every decision", icon: "shield" },
          { label: "Patient records stored in Canada", icon: "calendarStar" },
          { label: "Province-specific billing PINs and services", icon: "chartStar" },
          { label: "One record, booking to follow-up", icon: "grid" },
          { label: "Pharmacy website included", icon: "globe" },
        ],
      },
      {
        blockType: "homeRoles",
        eyebrow: "Built For Every Role",
        title: "Every Person On Your Team, / One Platform.",
        description: "Technicians, pharmacists, owners and patients each get the part of ZeeNovo they need, all working from the same patient record. Intake, the clinical visit, follow-up and reporting connect, so nothing is typed twice.",
        roles: [
          { title: "Technician", text: "Walk-ins and online bookings share one queue, and screening is captured before the pharmacist starts.", items: [
            { title: "Walk-in queue", text: "Bring walk-ins into the same queue as online bookings.", icon: "waitlist" },
            { title: "Screening captured", text: "Complete the screening questions and mark the visit ready for the pharmacist.", icon: "screening" },
            { title: "Near misses logged", text: "Log a near miss at the final check, while it’s fresh.", icon: "flag" },
          ] },
          { title: "Pharmacist", text: "Screening answers, flags and saved directions are ready when the visit opens. You make every clinical decision.", items: [
            { title: "Answers on screen", text: "Screening answers, health flags and allergies are ready when the visit opens.", icon: "profile" },
            { title: "Saved directions", text: "Pick the medicine and directions from your saved presets. You decide.", icon: "treatment" },
            { title: "Fax and billing PIN", text: "Fax the physician from the visit and see the billing PIN for the service.", icon: "docEfax" },
          ] },
          { title: "Owner", text: "Revenue by service and pharmacist, team productivity and open safety actions, together in one monthly view.", items: [
            { title: "Estimated revenue", text: "By service and by pharmacist, from completed visits.", icon: "trend" },
            { title: "Team productivity", text: "Staff productivity, follow-up status and top services.", icon: "group" },
            { title: "Safety actions", text: "Open incidents, overdue SOP sign-offs and CQI follow-ups.", icon: "shield" },
          ] },
          { title: "Patient", text: "Book for the whole family online or by voice, answer questions before arriving and get follow-ups by email.", items: [
            { title: "Online or voice booking", text: "Book for the whole family from the pharmacy website or by speaking.", icon: "calendar" },
            { title: "Questions before the visit", text: "Answer the screening questions online before arriving.", icon: "intake" },
            { title: "Follow-up and reminders", text: "Follow-up questions and next-dose reminders arrive by email.", icon: "followup" },
          ] },
        ],
      },
      {
        blockType: "homeClinical",
        eyebrow: "ZeeNovo Clinical",
        title: "Guided Clinical Care, / From Intake to Follow-up.",
        screening: { title: "Guided Screening", text: "Questions branch on every answer. / You confirm every treatment step." },
        provinces: {
          title: "Province-Aware Services",
          text: "Billing PINs, conditions and forms / follow your province.",
          provinces: ["Ontario", "Alberta", "British Columbia", "Saskatchewan", "Nova Scotia", "New Brunswick"],
        },
        intake: {
          title: "Intake Before the Visit",
          text: "Patients answer screening questions when they book. / Walk-ins join the same queue.",
          action: explore("/products/clinical/minor-ailments"),
        },
        flags: { title: "Red Flags at the Decision Point", text: "Referral criteria appear where the decision is made. / Stop flags end the visit and record why." },
        testing: {
          title: "Point-of-Care Testing",
          text: "Test results recorded on the visit, with a physician report to fax.",
          action: explore("/products/clinical/point-of-care-testing"),
          status: "Early access",
        },
        forms: {
          title: "Pharmacy Forms",
          text: "27 national and provincial forms, pre-filled from the patient record, signed and sent.",
          action: explore("/products/clinical/forms"),
          status: "Coming soon",
        },
      },
      {
        blockType: "homeServices",
        eyebrow: "ZeeNovo Clinical",
        title: "Services You Can Deliver",
        items: [
          { title: "Minor Ailments", photo: await media("/assets/f5e4ae1e-be0f-4560-8044-151148eed778.png", "Minor Ailments"), href: "/products/clinical/minor-ailments" },
          { title: "Vaccinations and Injections", photo: await media("/assets/dd83cfb3-a182-486f-b85c-8aef99ccce51.png", "Vaccinations and Injections"), href: "/products/clinical/vaccinations" },
          { title: "Prescription Requests", photo: await media("/assets/4108db03-04c5-42e7-948a-ba0c4db5257d.png", "Prescription Requests"), href: "/products/clinical/prescriptions-and-injections" },
          { title: "Medication Reviews · Early access", photo: await media("/assets/9c9f84c0-39be-42a7-99d7-139ef5193561.png", "Medication Reviews · Early access"), href: "/products/clinical/medication-review" },
        ],
      },
      {
        blockType: "homePhilosophy",
        eyebrow: "Our Philosophy",
        phrases: ["The pharmacist decides.", "ZeeNovo guides"],
        highlight: "and records.",
        text: "Built by a practising Ontario pharmacist / and pharmacy owner. ZeeNovo never / makes a clinical decision.",
        action: { label: "About ZeeNovo", href: "/company/about" },
      },
      {
        blockType: "homeCare",
        photo: await media("/assets/figma-care-background.svg", "Pharmacist preparing care"),
        eyeLabel: "Conjunctivitis",
        biteLabel: "Insect Bites",
        title: "Minor Ailment Visits, / Structured and / Fully Documented.",
        text: "Guided screening, red flags, saved directions, a generated prescription and physician fax in one visit. The pharmacist decides.",
        action: { label: "See Minor Ailments", href: "/products/clinical/minor-ailments" },
      },
      {
        blockType: "homeSafety",
        eyebrow: "ZeeNovo Assure",
        title: "A Safety Program / Your Team Will Use.",
        incidents: { title: "Guided Incident / Reporting", text: "Structured fields for what happened, the process / stage, discovery and contributing factors." },
        cqi: { title: "CQI With a Paper Trail", text: "Link incidents, record the learning and give / every action an owner and a due date." },
        sops: {
          title: "SOPs and Staff Competency",
          text: "Assign the current SOP version, track sign-off / and assess staff by role.",
          action: explore("/products/assure/incident-reporting"),
          photo: await media("/assets/ea08526b-1808-472b-849e-93bda528c8b0.png", "Healthcare team"),
        },
        ismp: { title: "Submitted to ISMP Canada", text: "Incident data goes to ISMP Canada's National / Incident Data Repository." },
        assign: { title: "Assign SOPs by Role", text: "Send the current SOP version to a role or a person, set a deadline and record every sign-off." },
        assessments: { title: "Staff Assessments", text: "Scored by module across four roles, with 43 modules and 258 questions. Low scores point to the SOP or refresher to assign." },
        selfAssessment: { title: "Pharmacy Self-Assessment", text: "63 questions across six safety domains, with a Pharmacy Safety Score and the gaps by domain." },
      },
      {
        blockType: "homeTestimonials",
        eyebrow: "Customers",
        title: "What Pharmacy Teams / Say About ZeeNovo",
        items: [
          {
            quote: "Since moving to ZeeNovo, our clinical and vaccination revenue has reached record levels.",
            name: "MapleMeds Pharmacies",
            role: "Ontario",
            photo: await media("/assets/5b734216-5ba4-48bd-a674-a5413cbf1a41.png", "Smiling customer"),
          },
          {
            quote: "Our clinical revenue improved within weeks of going live.",
            name: "Oshawa Lakeview Pharmacy",
            role: "Ontario",
            photo: await media("/assets/998a6308-7f28-4cde-82dc-76957dcfcae4.png", "Smiling customer wearing glasses"),
          },
        ],
      },
      {
        blockType: "homeCta",
        eyebrow: "Get started",
        title: "See ZeeNovo with / your own services.",
        action: { label: "Book a Demo", href: "/book-a-demo" },
      },
    ],
  }];
}
