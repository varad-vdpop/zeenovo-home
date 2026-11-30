import AppScreen from "./AppScreen";
import styles from "./MedsCheckProviderPreview.module.css";

// ZeeNovo Clinical's medication review at its last step, Communications, redrawn from the product for the Medication
// Review page's "Keep the prescriber in the loop" section: the patient header, the review progress with its intake,
// assessment and wrap-up steps, and the provider notification generated from the review, ready to fax, beside the
// physician on file and the fax log. Names, numbers and medicines are sample data (555 numbers).

const icon = {
  check: "m6 12.5 4 4 8-9",
  send: "m21 3-9.5 9.5M21 3l-6.5 18-3-8.5L3 9.5z",
  download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  phone: "M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

// The review's steps, grouped as in the product. Diabetes education only opens for diabetes reviews.
const groups = [
  { title: "Intake", steps: ["Profile", "Allergies & medical conditions", "Service & reason"] },
  { title: "Assessment", steps: ["Medications", "Clinical review", "Diabetes education"] },
  { title: "Wrap-up", steps: ["Family physician", "Review & sign-off", "Communications"] },
];
const current = "Communications";
const locked = "Diabetes education";

const recommendations = [
  ["Ibuprofen 200 mg (OTC)", "Taken with ramipril. Suggest acetaminophen instead."],
  ["Atorvastatin 20 mg", "Confirm continued need at next visit."],
  ["Metformin 500 mg", "Doses missed at lunch. Moved to breakfast and supper."],
] as const;

export default function MedsCheckProviderPreview() {
  return <AppScreen className={styles.panel} app="clinicalAdmin" active="Medication reviews" crumbs={["Home", "Medication reviews", "Margaret Chen"]}
    label="A MedsCheck Annual review in ZeeNovo Clinical at its last step, Communications: the review progress with every step done, the provider notification generated from the review with three recommendations, ready to fax to the family physician on file, and the fax log">
    <div className={styles.patient}>
      <span className={styles.initials}>MC</span>
      <span className={styles.who}>
        <span className={styles.name}><b>Margaret Chen</b><i className={styles.complete}>Review completed</i></span>
        <small>Female, 75 yrs · DOB 14 Mar 1951 · Toronto, ON · Started 10 Dec 2026, 2:05 pm</small>
      </span>
      <span className={styles.service}>MedsCheck Annual</span>
    </div>

    <div className={styles.body}>
      <aside className={styles.progress}>
        <span className={styles.progressHead}><b>Review progress</b><small>7 of 8</small></span>
        <span className={styles.bar}><i /></span>
        {groups.map((group) => <div key={group.title} className={styles.group}>
          <p className={styles.groupTitle}>{group.title}</p>
          {group.steps.map((step) => <span key={step} className={`${styles.step} ${step === current ? styles.current : step === locked ? styles.locked : ""}`}>
            <span className={styles.dot}>{step === current ? 9 : step === locked ? <Glyph name="lock" /> : <Glyph name="check" />}</span>
            <span>{step}{step === locked && <small>For diabetes reviews</small>}</span>
          </span>)}
        </div>)}
      </aside>

      <div className={styles.main}>
        <div className={styles.stepHead}>
          <p className={styles.stepNo}>Step 9 of 9</p>
          <b>Communications</b>
          <small>Send the review&apos;s documents to the prescriber and the patient.</small>
        </div>

        <div className={styles.cols}>
          <section className={`${styles.card} ${styles.note}`}>
            <div className={styles.noteHead}>
              <p className={styles.label}>Provider notification</p>
              <b>Pharmacist&apos;s notification to prescriber</b>
              <span className={styles.generated}><Glyph name="clock" />Generated from the review</span>
            </div>
            <dl className={styles.meta}>
              <div><dt>To</dt><dd>Dr. Maya Thompson</dd></div>
              <div><dt>From</dt><dd>Northfield Pharmacy</dd></div>
            </dl>
            <p className={styles.label}>Recommendations</p>
            <ol className={styles.recs}>
              {recommendations.map(([drug, text]) => <li key={drug}><b>{drug}</b><span>{text}</span></li>)}
            </ol>
            <div className={styles.actions}>
              <span className={styles.primary}><Glyph name="send" />Fax to Dr. Thompson</span>
              <span className={styles.outline}><Glyph name="download" />PDF</span>
            </div>
          </section>

          <div className={styles.side}>
            <section className={styles.card}>
              <div className={styles.cardHead}><p className={styles.label}>Family physician</p><span className={styles.onFile}>On file</span></div>
              <div className={styles.doctor}>
                <span className={styles.docInitials}>MT</span>
                <span><b>Dr. Maya Thompson</b><small>Family Medicine · Toronto</small></span>
              </div>
              <span className={styles.fax}><Glyph name="phone" />Fax (416) 555-0182</span>
            </section>

            <section className={styles.card}>
              <p className={styles.label}>Fax log</p>
              <ul className={styles.log}>
                <li><b>Personal medication record</b><small>To Dr. Thompson · 2:41 pm</small><i className={styles.delivered}>Delivered</i></li>
                <li><b>Take-home summary</b><small>Printed for the patient</small><i className={styles.printed}>Printed</i></li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  </AppScreen>;
}
