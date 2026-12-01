import type { ReactNode } from "react";
import AppScreen from "./AppScreen";
import styles from "./MagistralScreens.module.css";

// ZeeNovo Magistral screens for the Magistral product page, drawn from the product: the master formulation record,
// the "As Per MFR" calculation, the risk assessment, batch records with their stages and sign-offs, ingredients and
// stock, recalls, room logs and the quote. Each is a cropped tab of the app. Names, lots and numbers are sample data
// for one pharmacy (Northfield Pharmacy): Dr. Anika Patel signs as pharmacist, Marcus Lee compounds as technician.

const icon = {
  check: "M5 12.5 10 17l9-10",
  dot: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  plus: "M12 5v14M5 12h14",
  close: "M6 6l12 12M18 6 6 18",
  alert: "M12 4 2.5 20h19L12 4Zm0 6v4m0 3h.01",
  book: "M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Zm0 13a3 3 0 0 1 3-3h10",
  shield: "M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z",
  pen: "M4 20h4L19 9l-4-4L4 16v4Z",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z",
  left: "m15 6-6 6 6 6",
  right: "m9 6 6 6-6 6",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

type Tone = "green" | "blue" | "orange" | "red" | "grey" | "purple";
function Pill({ tone, dot = false, children }: { tone: Tone; dot?: boolean; children: ReactNode }) {
  return <i className={`${styles.pill} ${styles[tone]}`}>{dot && <span className={styles.pillDot} />}{children}</i>;
}

function Card({ title, aside, grow = false, className = "", children }: { title: ReactNode; aside?: ReactNode; grow?: boolean; className?: string; children: ReactNode }) {
  return <div className={`${styles.card} ${grow ? styles.grow : ""} ${className}`}>
    <span className={styles.cardHead}><b>{title}</b>{aside}</span>
    {children}
  </div>;
}

const stages = ["Intake", "Materials", "Compounding", "QC", "Verify", "Release"] as const;
/** The batch's six stages: done ones carry a green check, the current one is outlined in blue. */
function Stages({ current }: { current: number }) {
  return <span className={styles.stages}>{stages.map((stage, index) => <span key={stage} className={index === current ? styles.stageOn : ""}>
    <i className={index < current ? styles.stageDone : ""}>{index < current ? <Glyph name="check" /> : index + 1}</i>
    <span><b>{stage}</b><small>{index < current ? "done" : index === current ? "current" : "pending"}</small></span>
  </span>)}</span>;
}

/** A batch's title line, as the batch record page shows it. */
function BatchHead({ batch, status, from, rx, size }: { batch: string; status: ReactNode; from: string; rx: string; size: string }) {
  return <span className={styles.head}>
    <small>{batch} · Master Batch Record</small>
    <b className={styles.title}>Batch {batch}{status}</b>
    <span className={styles.meta}><span>From MFR <b>{from}</b></span><span>Rx <b>{rx}</b></span><span>Size <b>{size}</b></span></span>
  </span>;
}

// Master formulas: one approved version in use, earlier versions kept with the batches that used them.
function MasterFormula() {
  return <AppScreen className={styles.panel} app="magistral" active="Formulations" crumbs={["Home", "Formulations & MFRs"]}
    label="A master formulation record in ZeeNovo Magistral: Ketoprofen 10% in PLO gel, version 3 active and approved for compounding, with its version history. Version 3 was approved and e-signed by a second pharmacist; versions 1 and 2 are retired and keep their batches.">
    <span className={styles.head}>
      <small>MFR-0012 · Master Formulation Record</small>
      <b className={styles.title}>Ketoprofen 10% in PLO Gel<Pill tone="blue">v3 · active</Pill></b>
      <span className={styles.meta}><span>Form <b>Topical gel</b></span><span>Batch size <b>100.00 g</b></span><span>Review due <b>Mar 4, 2028</b></span></span>
      <span className={styles.pills}><Pill tone="green"><Glyph name="check" />Active, approved for compounding</Pill><Pill tone="blue">Reference verified</Pill><Pill tone="grey">Non-hazardous · NAPRA</Pill></span>
    </span>
    <span className={styles.tabs}><span>Formula</span><span>Risk assessment</span><span>Reference & BUD</span><b>Version history</b></span>
    <div className={styles.split}>
      <Card title="Version history & approvals">
        <span className={styles.versions}>
          <span><i className={styles.dotGreen} /><span><b>v3, current · 14 batches</b><small>Approved & e-signed by Dr. Anika Patel · Mar 4, 2026</small><small>Authored by Marcus Lee</small></span></span>
          <span><i /><span><b>v2, retired · 22 batches</b><small>Superseded Mar 4, 2026 · its batches keep v2</small></span></span>
          <span><i /><span><b>v1, retired · 9 batches</b><small>Superseded Jun 18, 2025</small></span></span>
        </span>
        <span className={styles.signed}><Glyph name="check" /><span><b>Current version approved & e-signed</b><small>Mar 4, 2026 · audit-logged</small></span></span>
      </Card>
      <span className={styles.stack}>
        <Card title="Reference & BUD">
          <span className={styles.ref}><i><Glyph name="book" /></i><span><b>USP-NF monograph</b><small>Cited for the 30-day BUD</small></span><Pill tone="green">BUD</Pill></span>
        </Card>
        <Card title="Record control" grow>
          <span className={styles.rows}>
            <span><small>Status</small><b className={styles.okText}>Active</b></span>
            <span><small>Effective</small><b>Mar 4, 2026</b></span>
            <span><small>Next review</small><b>Mar 4, 2028</b></span>
            <span><small>Audit trail</small><b>Enabled</b></span>
          </span>
        </Card>
      </span>
    </div>
  </AppScreen>;
}

// Formula engine: the "As Per MFR" amount for each ingredient, and how it was worked out.
function FormulaEngine() {
  return <AppScreen className={`${styles.panel} ${styles.dimmed}`} app="magistral" active="Batch Records" crumbs={["Home", "Batch Records"]}
    label="A batch's materials in ZeeNovo Magistral with the calculation explained: 60 g of diclofenac 10% cream needs 6.0000 g of diclofenac, scaled by the 1.07 salt factor to 6.4200 g of diclofenac sodium to weigh.">
    <BatchHead batch="B-0032" status={<Pill tone="orange">In process</Pill>} from="MFR-0009 v1" rx="RX-0044 · Priya Shah" size="60.00 g" />
    <Stages current={2} />
    <Card title="Materials, lot & weight capture" aside={<small>traced by lot for recall</small>}>
      <span className={styles.table}>
        <span className={`${styles.tr} ${styles.th} ${styles.materials}`}><span>Ingredient</span><span>As per MFR</span><span>Lot</span><span>Actual</span></span>
        <span className={`${styles.tr} ${styles.materials}`}><span><b>Diclofenac sodium</b><small className={styles.link}>View explanation</small></span><span>6.4200 g</span><span>DS-4471</span><span className={styles.okText}>6.4200 g ✓</span></span>
        <span className={`${styles.tr} ${styles.materials}`}><span><b>Polyethylene glycol 400</b><small className={styles.link}>View explanation</small></span><span>1.8000 mL</span><span>PG-2203</span><span className={styles.okText}>1.8000 mL ✓</span></span>
        <span className={`${styles.tr} ${styles.materials}`}><span><b>Versapro cream base</b><small className={styles.link}>View explanation</small></span><span>to 60.00 g</span><span>VP-1180</span><span className={styles.okText}>q.s. ✓</span></span>
      </span>
    </Card>
    <span className={styles.scrim} />
    <span className={styles.dialog}>
      <span className={styles.dialogHead}><span><b>How “As Per MFR” was calculated</b><small>Diclofenac sodium · active</small></span><i><Glyph name="close" /></i></span>
      <span className={styles.calc}>
        <span><small>1. Strength 10% w/w applied to batch size.</small><b>60 g × 10% w/w = 6.0000 g</b></span>
        <span><small>2. Salt factor: strength written as the base, so scale up to the salt form.</small><b>6.0000 g × 1.07 (salt factor) = 6.4200 g</b></span>
        <span><small>3. As-Per-MFR amount to weigh.</small><b>6.4200 g</b></span>
      </span>
      <span className={styles.result}><small>Result, As Per MFR</small><b>6.4200 g</b></span>
    </span>
  </AppScreen>;
}

function Choice({ yes }: { yes: boolean }) {
  return <span className={styles.choice}><span className={yes ? "" : styles.chosen}>No</span><span className={yes ? styles.chosen : ""}>Yes</span></span>;
}

// Risk assessment: the guided questions, and the level the NAPRA decision path indicates.
function RiskAssessment() {
  return <AppScreen className={styles.panel} app="magistral" active="Risk Assessment" crumbs={["Home", "Risk Assessment"]}
    label="A risk assessment in ZeeNovo Magistral for Ketoprofen 10% in PLO gel: answers to the NAPRA questions, and the indicated level, Level B, from a WHMIS health hazard, the need for ventilation and an occasional small quantity. Signed off by the supervising pharmacist.">
    <span className={styles.head}>
      <small>Risk assessment</small>
      <b className={styles.title}>MFR-0012 · Ketoprofen 10% in PLO Gel</b>
    </span>
    <span className={styles.banner}>Signed off by Dr. Anika Patel on Mar 4, 2026 · Level B · next review Mar 4, 2027.</span>
    <div className={styles.split}>
      <Card title="A · Identify the risk(s)">
        <span className={styles.questions}>
          <span><small>3. Is any ingredient on the NIOSH List of Hazardous Drugs, 2024?</small><Choice yes={false} /></span>
          <span><small>4. Does WHMIS information (SDS section 2) identify a health hazard?</small><Choice yes /></span>
          <span><small>5a. Does any ingredient require ventilation for preparation?</small><Choice yes /></span>
          <span><small>9. Is this an occasional small quantity?</small><Choice yes /></span>
        </span>
      </Card>
      <span className={styles.stack}>
        <span className={`${styles.card} ${styles.level} ${styles.grow}`}>
          <small className={styles.over}>Indicated level (NAPRA decision path)</small>
          <b>Level B</b>
          <span className={styles.reasons}><span>1. WHMIS health hazard</span><span>2. Needs ventilation</span><span>3. Occasional small quantity</span></span>
          <small>A rule, not AI. The pharmacist chooses the final level (question 16).</small>
        </span>
      </span>
    </div>
  </AppScreen>;
}

const steps = [
  { text: "Weigh ketoprofen, levigate with ethanol", by: "Marcus Lee · 10:42 am" },
  { text: "Incorporate into the PLO base in the mortar", by: "Marcus Lee · 10:51 am" },
  { text: "Pass through the ointment mill twice", by: "" },
  { text: "Fill amber pumps and attach the label", by: "" },
] as const;

// Batch records: every step signed as it happens, and a second person to verify.
function BatchRecord() {
  return <AppScreen className={styles.panel} app="magistral" active="Batch Records" crumbs={["Home", "Batch Records"]}
    label="A batch record in ZeeNovo Magistral at the compounding stage: intake and materials done, two of four compounding steps signed by the technician, and verification waiting for a pharmacist who did not compound the batch.">
    <BatchHead batch="B-0031" status={<Pill tone="orange">In process</Pill>} from="MFR-0012 v3" rx="RX-0042 · Priya Shah" size="100.00 g" />
    <Stages current={2} />
    <div className={styles.split}>
      <Card title="Compounding steps" aside={<small>2 / 4 complete</small>}>
        <span className={styles.steps}>{steps.map((step, index) => <span key={step.text} className={step.by ? styles.stepDone : ""}>
          <i>{step.by ? <Glyph name="check" /> : index + 1}</i>
          <span><b>{step.text}</b><small>{step.by ? `Signed · ${step.by}` : "Tap to sign"}</small></span>
        </span>)}</span>
      </Card>
      <span className={styles.stack}>
        <Card title="Sign-off status" grow>
          <span className={styles.signoffs}>
            <span><i className={styles.dotGreen} /><span><b>Compound</b><small>Marcus Lee · Technician</small></span></span>
            <span><i /><span><b>Verify</b><small>Pending · another pharmacist</small></span></span>
            <span><i /><span><b>Release</b><small>Pending</small></span></span>
          </span>
        </Card>
        <span className={styles.note}><Glyph name="lock" />Whoever compounds a batch cannot verify it.</span>
      </span>
    </div>
  </AppScreen>;
}

const ingredients = [
  { name: "Ketoprofen", grade: "USP", type: "API", hand: "75 g", lots: "2 lots · exp. 2027-02-18", status: <Pill tone="green">In stock</Pill> },
  { name: "Lidocaine hydrochloride", grade: "USP", type: "API", hand: "10 g", lots: "1 lot · exp. 2026-12-14", status: <Pill tone="orange">Expiring</Pill> },
  { name: "Baclofen", grade: "USP", type: "API", hand: "50 g", lots: "1 lot · pending CoA", status: <Pill tone="purple">Quarantine</Pill> },
  { name: "Camphor", grade: "USP", type: "API", hand: "25 g", lots: "1 lot · exp. 2026-11-30", status: <Pill tone="red">Expired</Pill> },
  { name: "PLO gel base", grade: "", type: "Base", hand: "480 g", lots: "1 lot · exp. 2027-04-01", status: <Pill tone="green">In stock</Pill> },
  { name: "Menthol", grade: "USP", type: "API", hand: "4 g", lots: "reorder at 5 g", status: <Pill tone="orange">Low</Pill> },
] as const;

// Ingredients and inventory: what is on the shelf, and which lots can be used.
function Inventory() {
  return <AppScreen className={styles.panel} app="magistral" active="Ingredients & Stock" crumbs={["Home", "Ingredients & Stock"]}
    label="Ingredients and stock in ZeeNovo Magistral: each ingredient with its amount on hand, lots and expiry, and a status. Ketoprofen and PLO base are in stock, lidocaine is expiring, baclofen is in quarantine pending its certificate of analysis, camphor has expired and menthol is low.">
    <span className={styles.pageHead}>
      <span><b className={styles.title}>Ingredients & Stock</b><small>Every ingredient the lab uses, with what’s on the shelf.</small></span>
      <span className={styles.buttons}><span className={styles.ghost}>Orders</span><span className={styles.primary}><Glyph name="plus" />Receive stock</span></span>
    </span>
    <span className={styles.alert}><Glyph name="alert" /><span><b>1 ingredient below the reorder point</b><small>Menthol (4 g of 5)</small></span><span className={styles.ghost}>Create order</span></span>
    <Card title="Ingredients" aside={<small>6 of 17</small>}>
      <span className={styles.chips}><b>Everything</b><span>In stock</span><span>Low</span><span>Expiring</span><span>Quarantine</span></span>
      <span className={styles.table}>
        <span className={`${styles.tr} ${styles.th} ${styles.stock}`}><span>Ingredient</span><span>On hand</span><span>Lots</span><span>Status</span></span>
        {ingredients.map((row) => <span key={row.name} className={`${styles.tr} ${styles.stock}`}>
          <span><b>{row.name}</b><small>{[row.grade, row.type].filter(Boolean).join(" · ")}</small></span>
          <span><b>{row.hand}</b></span>
          <span><small>{row.lots}</small></span>
          <span>{row.status}</span>
        </span>)}
      </span>
    </Card>
  </AppScreen>;
}

// Recalls: the lot traced to its batches and patients, and every contact logged before it closes.
function Recalls() {
  return <AppScreen className={styles.panel} app="magistral" active="Quality" crumbs={["Home", "Quality & Compliance"]}
    label="A recall in ZeeNovo Magistral: ketoprofen lot KT-2291 traced to three batches and seven patients, five of them contacted so far. The recall stays open until every patient is contacted.">
    <span className={styles.tabs}><span>Deviations / OOS</span><span>CAPA</span><span>Complaints</span><b>Recalls</b><span>Training</span></span>
    <Card title="Recalls & quarantines" aside={<span className={styles.danger}><Glyph name="alert" />Initiate recall</span>}>
      <span className={styles.table}>
        <span className={`${styles.tr} ${styles.th} ${styles.recalls}`}><span>ID</span><span>Trigger</span><span>Batches</span><span>Patients notified</span><span>Status</span></span>
        <span className={`${styles.tr} ${styles.recalls} ${styles.rowOn}`}><span><b>RCL-004</b><small>Mar 10</small></span><span><b>Supplier recall</b><small>Ketoprofen lot KT-2291</small></span><span>3</span><span><b>5 of 7</b></span><span><Pill tone="orange" dot>Open</Pill></span></span>
        <span className={`${styles.tr} ${styles.recalls}`}><span><b>RCL-003</b><small>Jan 22</small></span><span><b>Failed QC</b><small>Batch B-0024</small></span><span>1</span><span><b>2 of 2</b></span><span><Pill tone="green" dot>Closed</Pill></span></span>
        <span className={`${styles.tr} ${styles.recalls}`}><span><b>RCL-002</b><small>Nov 4</small></span><span><b>Out of specification</b><small>Lidocaine lot LD-0917</small></span><span>2</span><span><b>4 of 4</b></span><span><Pill tone="green" dot>Closed</Pill></span></span>
      </span>
      <span className={styles.trace}>
        <span className={styles.traceCol}><small>Lot</small><b>KT-2291</b></span>
        <Glyph name="right" />
        <span className={styles.traceCol}><small>Batches</small><b>B-0029 · B-0030 · B-0031</b></span>
        <Glyph name="right" />
        <span className={styles.traceCol}><small>Patients</small><b>7 · 5 contacted, 2 to call</b></span>
      </span>
    </Card>
    <small className={styles.foot}>Each patient contact and product return is logged. A recall closes only when every patient is contacted.</small>
  </AppScreen>;
}

const readings = [
  { date: "6 Mar", am: "21.0 °C · 40%", amBy: "ML", pm: "21.8 °C · 43%", pmBy: "AP", flag: false },
  { date: "7 Mar", am: "20.8 °C · 41%", amBy: "AP", pm: "21.5 °C · 42%", pmBy: "AP", flag: false },
  { date: "8 Mar", am: "21.3 °C · 42%", amBy: "ML", pm: "22.0 °C · 44%", pmBy: "ML", flag: false },
  { date: "9 Mar", am: "21.4 °C · 42%", amBy: "ML", pm: "21.9 °C · 44%", pmBy: "AP", flag: false },
  { date: "10 Mar", am: "21.1 °C · 41%", amBy: "ML", pm: "22.3 °C · 45%", pmBy: "AP", flag: false },
  { date: "11 Mar", am: "21.6 °C · 43%", amBy: "ML", pm: "26.1 °C · 47%", pmBy: "AP", flag: true },
  { date: "12 Mar", am: "21.2 °C · 42%", amBy: "ML", pm: "", pmBy: "", flag: false },
] as const;

// Quality and logs: the room log, kept twice a day, with out-of-range readings flagged for a report.
function Logs() {
  return <AppScreen className={styles.panel} app="magistral" active="Logs" crumbs={["Home", "Logs & Records"]}
    label="The compounding room log in ZeeNovo Magistral: morning and afternoon temperature and humidity readings with the initials of who took them. An afternoon reading of 26.1 °C is out of range and needs an environmental excursion report.">
    <span className={styles.tabs}><b>Room log (temp & RH)</b><span>Cleaning</span><span>Calibration</span><span>Controlled substances</span></span>
    <Card title="Room log, compounding room" aside={<span className={styles.month}><i><Glyph name="left" /></i>March 2026<i><Glyph name="right" /></i><span className={styles.primary}><Glyph name="plus" />Enter reading</span></span>}>
      <small className={styles.target}>Target <b>15–25 °C</b> and <b>30–60% RH</b> · 2 readings a day · Traceable TH-7001</small>
      <span className={styles.table}>
        <span className={`${styles.tr} ${styles.th} ${styles.log}`}><span>Date</span><span>AM temp · RH</span><span>Init.</span><span>PM temp · RH</span><span>Init.</span><span>Action</span></span>
        {readings.map((row) => <span key={row.date} className={`${styles.tr} ${styles.log}`}>
          <span><b>{row.date}</b></span>
          <span>{row.am}</span><span>{row.amBy}</span>
          <span>{row.pm ? <span className={row.flag ? styles.out : ""}>{row.pm}</span> : <span className={styles.add}>+ PM</span>}</span><span>{row.pmBy}</span>
          <span>{row.flag ? <Pill tone="red">Excursion report</Pill> : "–"}</span>
        </span>)}
      </span>
    </Card>
  </AppScreen>;
}

const costs = [
  { name: "Ketoprofen", role: "Active", qty: "6.00 g", unit: "$0.42", line: "$2.52" },
  { name: "Ethanol 95%", role: "Aid", qty: "1.80 mL", unit: "$0.41", line: "$0.74" },
  { name: "PLO gel base", role: "Base", qty: "52.20 g", unit: "$0.09", line: "$4.70" },
  { name: "Amber pump, 60 g", role: "Packaging", qty: "1 unit", unit: "$2.10", line: "$2.10" },
] as const;

// Pricing: the ingredient cost roll-up, the compounding fee and what the patient pays.
function Pricing() {
  return <AppScreen className={styles.panel} app="magistral" active="Pricing & Billing" crumbs={["Home", "Pricing & Billing"]}
    label="A quote in ZeeNovo Magistral for 60 g of ketoprofen 10% PLO gel: ingredient costs from inventory, a 10% markup, a $40.50 compounding fee and a $12.99 dispensing fee, $64.56 in total. Coverage pays $51.65 and the patient pays $12.91.">
    <span className={styles.tabs}><span>Recent quotes</span><b>Quote</b><span>Fee schedule</span></span>
    <span className={styles.patient}><i>PS</i><span><b>Priya Shah</b><small>Ketoprofen 10% PLO Gel · 60 g · RX-0042 · MFR-0012 v3</small></span></span>
    <div className={styles.split}>
      <Card title="Ingredient cost roll-up" aside={<small>from inventory</small>}>
        <span className={styles.table}>
          <span className={`${styles.tr} ${styles.th} ${styles.costs}`}><span>Ingredient</span><span>Qty</span><span>Cost/unit</span><span>Line</span></span>
          {costs.map((row) => <span key={row.name} className={`${styles.tr} ${styles.costs}`}>
            <span><b>{row.name}</b><small>{row.role}</small></span><span>{row.qty}</span><span>{row.unit}</span><span><b>{row.line}</b></span>
          </span>)}
        </span>
        <small className={styles.fee}>Compounding fee: 27 min × $1.50 = <b>$40.50</b></small>
      </Card>
      <Card title={<><Glyph name="doc" />Invoice</>}>
        <span className={styles.rows}>
          <span><small>Ingredients + packaging</small><b>$10.06</b></span>
          <span><small>Markup (10%)</small><b>$1.01</b></span>
          <span><small>Compounding fee</small><b>$40.50</b></span>
          <span><small>Dispensing fee</small><b>$12.99</b></span>
          <span className={styles.total}><small>Subtotal</small><b>$64.56</b></span>
          <span><small>Less coverage</small><b className={styles.okText}>−$51.65</b></span>
        </span>
        <span className={styles.pays}><small>Patient pays</small><b>$12.91</b></span>
      </Card>
    </div>
  </AppScreen>;
}

// Inspection-ready records: a released batch with its trace and every signature, and a controlled change after release.
export function MagistralReleasedBatch() {
  return <AppScreen className={`${styles.panel} ${styles.whole}`} app="magistral" active="Batch Records" crumbs={["Home", "Batch Records"]}
    label="A released batch record in ZeeNovo Magistral: the formula version, ingredient lots and patient on one record, compounding, verification and release each signed with a name and role, and an amendment after release signed with a manager PIN and a reason.">
    <BatchHead batch="B-0028" status={<Pill tone="green" dot>Released</Pill>} from="MFR-0012 v3" rx="RX-0039 · Daniel Okafor" size="100.00 g" />
    <Stages current={6} />
    <div className={`${styles.split} ${styles.even}`}>
      <Card title="Batch summary">
        <span className={styles.rows}>
          <span><small>Formula</small><b>MFR-0012 v3</b></span>
          <span><small>Ingredient lots</small><b>KT-2291 · PLO-1183</b></span>
          <span><small>Patient</small><b>Daniel Okafor</b></span>
          <span><small>Assigned BUD</small><b>30 days</b></span>
          <span><small>Container</small><b>Amber pump, 100 g</b></span>
          <span><small>Storage</small><b>Room temperature</b></span>
          <span><small>Equipment</small><b>Analytical balance</b></span>
        </span>
      </Card>
      <span className={styles.stack}>
        <Card title="Sign-off status" grow>
          <span className={styles.signoffs}>
            <span><i className={styles.dotGreen} /><span><b>Compound</b><small>Marcus Lee · Technician</small></span></span>
            <span><i className={styles.dotGreen} /><span><b>Verify</b><small>Dr. Anika Patel · Pharmacist</small></span></span>
            <span><i className={styles.dotGreen} /><span><b>Release</b><small>Dr. Anika Patel · Pharmacist</small></span></span>
          </span>
          <span className={styles.amend}><Glyph name="pen" /><span><b>Amended after release</b><small>Manager PIN · Dr. Anika Patel</small><small>Reason: storage line corrected</small></span></span>
        </Card>
      </span>
    </div>
  </AppScreen>;
}

/** The screen for each group of the Magistral page's feature index, by key. */
export const magistralScreens = {
  masterFormula: MasterFormula,
  formulaEngine: FormulaEngine,
  riskAssessment: RiskAssessment,
  batchRecord: BatchRecord,
  inventory: Inventory,
  recalls: Recalls,
  logs: Logs,
  pricing: Pricing,
} as const;

export type MagistralScreenKey = keyof typeof magistralScreens;
