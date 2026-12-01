import AppScreen from "./AppScreen";
import styles from "./MedsCheckProviderPreview.module.css";

// ZeeNovo Clinical's medication review at its last step, Communications, redrawn from the product for the Medication
// Review page's "Keep the prescriber in the loop" section: the patient header, the review progress with its intake,
// assessment and wrap-up steps, the patient's take-home email, and the review documents, each to download or fax.
// Names, numbers and addresses are sample data.

const icon = {
  check: "m6 12.5 4 4 8-9",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z",
  alert: "M12 4 2.5 20h19L12 4Zm0 6v4.5m0 3h.01",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 1.5-9 6.5-9-6.5",
  printer: "M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z",
  file: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
  download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  refresh: "M20 11a8 8 0 0 0-14.7-4M4 4v4h4m-4 5a8 8 0 0 0 14.7 4M20 20v-4h-4",
  back: "m15 6-6 6 6 6",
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

// The review documents, as listed in the product. The provider notification has gone to the family physician by fax.
const documents = [
  { title: "Pharmacist's Worksheet", sent: false },
  { title: "Personal Medication Record", sent: false },
  { title: "Patient Take-Home Summary", sent: false },
  { title: "Healthcare Provider Notification", sent: true },
] as const;

export default function MedsCheckProviderPreview() {
  return <AppScreen className={styles.panel} app="clinicalAdmin" active="Medication reviews" crumbs={["Home", "Medication reviews", "Margaret Chen"]}
    label="A completed MedsCheck Annual review in ZeeNovo Clinical at its last step, Communications: the take-home documents ready to email to the patient, and the review documents to download or fax, with the healthcare provider notification faxed to the family physician">
    <div className={styles.patient}>
      <span className={styles.initials}>MC</span>
      <span className={styles.who}>
        <span className={styles.name}><b>Margaret Chen</b><i className={styles.complete}>Review completed</i></span>
        <small>Female, 75 yrs · DOB 14 Mar 1951 · Toronto, ON · Started 10 Dec 2026, 2:05 pm</small>
      </span>
      <span className={styles.flags}>
        <span className={styles.warn}><Glyph name="alert" />Allergies not recorded</span>
        <span className={styles.service}>MedsCheck Annual</span>
      </span>
    </div>

    <div className={styles.body}>
      <aside className={styles.progress}>
        <span className={styles.progressHead}><b>Review progress</b><small>7 of 8</small></span>
        <span className={styles.bar}><i /></span>
        {groups.map((group) => <div key={group.title} className={styles.group}>
          <p className={styles.groupTitle}>{group.title}</p>
          {group.steps.map((step) => <span key={step} className={`${styles.step} ${step === current ? styles.current : step === locked ? styles.locked : ""}`}>
            <span className={styles.dot}>{step === current ? 9 : step === locked ? <Glyph name="lock" /> : <Glyph name="check" />}</span>
            <span>{step}{step === locked && <small>Available for diabetes reviews</small>}</span>
          </span>)}
        </div>)}
      </aside>

      <div className={styles.main}>
        <div className={styles.stepHead}>
          <p className={styles.stepNo}>Step 9 of 9</p>
          <b>Communications</b>
          <small>Send the completed review documents to the patient and their care team.</small>
        </div>

        <section className={styles.card}>
          <div className={styles.cardHead}>
            <span className={`${styles.cardIcon} ${styles.violet}`}><Glyph name="mail" /></span>
            <span className={styles.cardTitle}><b>Patient email</b><small>Send the patient their documents when you are ready.</small></span>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.doc}>
              <span className={styles.docIcon}><Glyph name="mail" /></span>
              <span className={styles.docText}><b>Take-home documents</b><small>Personal Medication Record and Patient Take-Home Summary.</small><span className={styles.docMeta}><i className={styles.notSent}>Not sent</i>margaret.chen@email.com</span></span>
              <span className={styles.docActions}><span className={styles.outline}><Glyph name="mail" />Send email</span></span>
            </div>
          </div>
        </section>

        <section className={styles.card}>
          <div className={styles.cardHead}>
            <span className={`${styles.cardIcon} ${styles.violet}`}><Glyph name="printer" /></span>
            <span className={styles.cardTitle}><b>Review documents</b><small>Download a PDF or send it by fax. Confirm the recipient before sending.</small></span>
            <span className={styles.docActions}><span className={styles.outline}><Glyph name="download" />Download all</span><span className={styles.outline}><Glyph name="refresh" />Refresh status</span></span>
          </div>
          <div className={styles.cardBody}>
            {documents.map((document) => <div key={document.title} className={styles.doc}>
              <span className={styles.docIcon}><Glyph name="file" /></span>
              <span className={styles.docText}><b>{document.title}</b><span className={styles.docMeta}>{document.sent
                ? <><i className={styles.sentPill}>Sent</i>Dr. Daniel Reyes · fax (519) 555-0193</>
                : <><i className={styles.notSent}>Not sent</i>Family physician: Choose when sending</>}</span></span>
              <span className={styles.docActions}><span className={styles.outline}><Glyph name="download" />Download</span><span className={styles.outline}><Glyph name="printer" />Send fax</span></span>
            </div>)}
          </div>
        </section>

        <div className={styles.footer}>
          <span className={styles.readOnly}><Glyph name="lock" />Completed review · Read only</span>
          <span className={styles.buttons}><span className={styles.outline}><Glyph name="back" />Back</span></span>
        </div>
      </div>
    </div>
  </AppScreen>;
}
