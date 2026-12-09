import type { AreaBlockType, Renderers } from "@/components/blocks/types";
import { ClinicalAfterAssessment, ClinicalConnected, ClinicalFollowup, ClinicalHero, ClinicalMinorAilments, ClinicalMoreServices, ClinicalServices, ClinicalWorkflow } from "./Clinical";
import { IndependentWeek } from "./IndependentPharmacies";
import { IncidentAfterVisit, IncidentAnalytics, IncidentCompliance, IncidentHero } from "./IncidentReporting";
import { MinorAilmentsAfterVisit, MinorAilmentsAssessment, MinorAilmentsCapabilities, MinorAilmentsConditions, MinorAilmentsHero } from "./MinorAilments";

export const productPagesRenderers: Renderers<AreaBlockType<"clinical" | "minorAilments" | "independent" | "incident">> = {
  clinicalHero: (block) => <ClinicalHero block={block} />,
  clinicalServices: (block) => <ClinicalServices block={block} />,
  clinicalMinorAilments: (block) => <ClinicalMinorAilments block={block} />,
  clinicalMoreServices: (block) => <ClinicalMoreServices block={block} />,
  clinicalWorkflow: (block) => <ClinicalWorkflow block={block} />,
  clinicalAfterAssessment: (block) => <ClinicalAfterAssessment block={block} />,
  clinicalFollowup: (block) => <ClinicalFollowup block={block} />,
  clinicalConnected: (block) => <ClinicalConnected block={block} />,
  minorAilmentsHero: (block) => <MinorAilmentsHero block={block} />,
  minorAilmentsCapabilities: (block) => <MinorAilmentsCapabilities block={block} />,
  minorAilmentsConditions: (block) => <MinorAilmentsConditions block={block} />,
  minorAilmentsAssessment: (block) => <MinorAilmentsAssessment block={block} />,
  minorAilmentsAfterVisit: (block) => <MinorAilmentsAfterVisit block={block} />,
  independentWeek: (block) => <IndependentWeek block={block} />,
  incidentHero: (block) => <IncidentHero block={block} />,
  incidentAnalytics: (block) => <IncidentAnalytics block={block} />,
  incidentCompliance: (block) => <IncidentCompliance block={block} />,
  incidentAfterVisit: (block) => <IncidentAfterVisit block={block} />,
};
