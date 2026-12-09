import type { MediaItem } from "@/components/blocks/media";

export const people = {
  clinicalPharmacist: { src: "/assets/clinical/hero-pharmacist.png", width: 1086, height: 1448 },
  vaccinationPharmacist: { src: "/assets/clinical/vaccination-pharmacist.png", width: 1086, height: 1448 },
  minorPharmacist: { src: "/assets/minor-ailments/hero-woman.png", width: 1122, height: 1402 },
  independentPharmacist: { src: "/assets/independent-pharmacies-hero.png", width: 1086, height: 1448 },
  followupPharmacist: { src: "/assets/minor-ailments/followup-pharmacist.png", width: 1122, height: 1402 },
} as const satisfies Record<string, MediaItem>;

export const art = {
  followupPanel: { src: "/assets/clinical/followup-panel.svg", width: 622, height: 421 },
  doseReminders: { src: "/assets/clinical/patient-reminders.svg", width: 579, height: 404 },
  sopTable: { src: "/assets/clinical/documentation-sop.svg", width: 549, height: 328 },
  incidentDashboard: { src: "/assets/incident-reporting-dashboard.svg", width: 723, height: 529 },
  complianceList: { src: "/assets/incident-reporting-compliance-list.svg", width: 637, height: 483 },
  exports: { src: "/assets/incident-reporting-exports.svg", width: 642, height: 400 },
  crossProduct: { src: "/assets/incident-reporting-cross-product.svg", width: 642, height: 400 },
  assessmentPanel: { src: "/assets/minor-ailments/assessment-panel.svg", width: 600, height: 600 },
  physicianCard: { src: "/assets/minor-ailments/physician-card.svg", width: 636, height: 584 },
  followupCard: { src: "/assets/minor-ailments/followup-card.svg", width: 636, height: 584 },
  canadaMap: { src: "/assets/103abc16-f0b0-4599-8fe4-c030b6ce4b32.svg", width: 423, height: 411 },
  metrics: { src: "/assets/provinces-cta-metrics.svg", width: 231, height: 278 },
  appointmentProfile: { src: "/assets/figma-appointment-profile-ui.svg", width: 743, height: 320 },
  guidedTreatment: { src: "/assets/figma-guided-treatment-ui.svg", width: 337, height: 329 },
  patientFlags: { src: "/assets/figma-patient-flags-ui.svg", width: 326, height: 323 },
  analyticsChart: { src: "/assets/figma-analytics-chart.svg", width: 643, height: 345 },
  voicePhone: { src: "/assets/figma-intelligence-phone.svg", width: 363, height: 301 },
  sopDashboard: { src: "/assets/figma-assure-sop-dashboard.svg", width: 564, height: 254 },
} as const satisfies Record<string, MediaItem>;

export type PersonKey = keyof typeof people;
export type ArtKey = keyof typeof art;
