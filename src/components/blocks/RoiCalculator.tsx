"use client";

import Image from "next/image";
import { useState } from "react";
import c from "@/components/blocks/styles/clinical.module.css";
import b from "./blocks.module.css";
import { lines } from "./lines";
import type { RoiBlock } from "./types";

type Inputs = RoiBlock["inputs"];
type InputKey = keyof Inputs;

const fields: InputKey[] = ["visits", "fee", "vaccinations", "incidents", "hourlyCost", "minutesPerService", "minutesPerIncident", "minutesPerVisit"];

const startingValues = (inputs: Inputs): Record<InputKey, number> => ({
  visits: inputs.visits.value,
  fee: inputs.fee.value,
  vaccinations: inputs.vaccinations.value,
  incidents: inputs.incidents.value,
  hourlyCost: inputs.hourlyCost.value,
  minutesPerService: inputs.minutesPerService.value,
  minutesPerIncident: inputs.minutesPerIncident.value,
  minutesPerVisit: inputs.minutesPerVisit.value,
});

const money = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });

export default function RoiCalculator({ block }: { block: RoiBlock }) {
  const [values, setValues] = useState(() => startingValues(block.inputs));
  const [planIndex, setPlanIndex] = useState(() => Math.max(0, block.plans.findIndex((plan) => plan.preselected)));
  const plan = block.plans[planIndex];

  const clinicalServices = plan.clinical ? values.visits + values.vaccinations : 0;
  const incidentReports = plan.assure ? values.incidents : 0;
  const minutesSaved = clinicalServices * values.minutesPerService + incidentReports * values.minutesPerIncident;
  const hoursSaved = minutesSaved / 60;
  const timeValue = hoursSaved * values.hourlyCost;
  const extraAssessments = plan.clinical && values.minutesPerVisit > 0 ? Math.floor(minutesSaved / values.minutesPerVisit) : 0;
  const extraRevenue = extraAssessments * values.fee;
  const cost = plan.monthly;
  const net = timeValue + extraRevenue - cost;

  const number = (key: InputKey) => <label key={key}>
    <span className={b.label}>{block.inputs[key].label}</span>
    <input className={b.field} type="number" min={0} value={values[key]} onChange={(event) => setValues({ ...values, [key]: Math.max(0, Number(event.target.value) || 0) })} />
  </label>;

  return <section className={`${c.workflow} ${b.panelSection}`}>
    <div className={c.workflowPatterns} aria-hidden="true">
      <Image className={c.workflowLines} src="/assets/clinical/workflow-lines.svg" alt="" width={939.707} height={757.707} />
      <Image className={c.workflowBottomLines} src="/assets/clinical/workflow-lines.svg" alt="" width={939.707} height={757.707} />
    </div>
    <div className={`${c.workflowInner} ${b.panelInner}`}>
      <div className={`${c.workflowCopy} ${b.panelCopy}`}>
        <p className={c.eyebrow}>{block.eyebrow}</p>
        <h2>{lines(block.title)}</h2>
        <p className={c.workflowDescription}>{block.description}</p>
        <div className={`${b.panel} ${b.panelSpaced}`}>
          <div className={b.panelHeading}>{block.inputsTitle}</div>
          <div className={b.fields}>
            {fields.map(number)}
            <label className={b.full}><span className={b.label}>{block.planLabel}</span>
              <select className={b.field} value={planIndex} onChange={(event) => setPlanIndex(Number(event.target.value))}>{block.plans.map((option, index) => <option key={option.id ?? option.name} value={index}>{option.name}</option>)}</select>
            </label>
          </div>
          <p className={b.consent}>{block.assumptionsNote}</p>
        </div>
      </div>
      <div className={`${c.workflowArt} ${b.panelArt}`}>
        <div className={`${c.workflowForm} ${b.panelFrame}`}>
          <div className={b.panel} aria-live="polite">
            <div className={b.panelHeading}>{block.resultsTitle}</div>
            <dl className={b.results}>
              <div><dt>{block.results.hoursSaved}</dt><dd>{hoursSaved.toFixed(1)}</dd></div>
              <div><dt>{block.results.timeValue}</dt><dd>{money.format(timeValue)}</dd></div>
              <div><dt>{block.results.extraVisits}</dt><dd>{extraAssessments}</dd></div>
              <div><dt>{block.results.extraRevenue}</dt><dd>{money.format(extraRevenue)}</dd></div>
              <div><dt>{block.results.cost}</dt><dd>{money.format(cost)}</dd></div>
              <div className={b.resultTotal}><dt>{block.results.net}</dt><dd>{money.format(net)}</dd></div>
            </dl>
            <p className={b.consent}>{block.disclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
