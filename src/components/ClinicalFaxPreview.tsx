import AppScreen from "./AppScreen";
import AppointmentFlow, { injectionSteps } from "./AppointmentFlow";
import styles from "./ClinicalFaxPreview.module.css";

// A medicine injection appointment in ZeeNovo Clinical at its Communication step, for the Documentation and eFax page's
// "Your choice on every visit" section: each document the visit produced, the fax number or email it goes to, and its
// send button. The assessment has its log open, showing the fax queued. Numbers are sample data (555 numbers).

const icon = {
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
  rx: "M7 3h7l4 4v14H7zM14 3v4h4M10 11v6m0-6h2.5a1.5 1.5 0 0 1 0 3H10m2 0 3 3",
  person: "M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 1.5-9 6.5-9-6.5",
  send: "m21 3-9.5 9.5M21 3l-6.5 18-3-8.5L3 9.5z",
  up: "m6 15 6-6 6 6",
  queued: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  next: "m9 6 6 6-6 6",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

const documents = [
  { title: "Assessment", glyph: "doc", to: "Northfield Pharmacy", number: "+1 519-555-0142", action: "Send Fax", log: true },
  { title: "Request Prescription", glyph: "rx", to: "Dr. Daniel Reyes", number: "+1 519-555-0193", action: "Send Fax", log: false },
  { title: "Vaccine Administration", glyph: "person", to: "Dr. Daniel Reyes", number: "+1 519-555-0193", action: "Send Fax", log: false },
  { title: "Immunisation", glyph: "mail", to: "Patient email", number: "sarah.johnson@email.com", action: "Send Email", log: false },
] as const;

export default function ClinicalFaxPreview() {
  return <AppScreen className={styles.panel} app="clinicalAdmin" phonePage active="Appointments" crumbs={["Home", "Appointments", "Sarah Johnson"]}
    label="A Prolia injection appointment in ZeeNovo Clinical at its Communication step: the assessment, prescription request and vaccine administration record each ready to fax, with the assessment's fax queued, and the immunisation record ready to email to the patient">
    <AppointmentFlow
      steps={injectionSteps}
      done={["Profile", "Patient screening", "Family Physician", "Medicine injection details", "Monitoring", "Complete"]}
      current="Communication"
      summary={[["Patient", "Sarah Johnson (41yrs)"], ["Service", "Prolia Injection (Medicine Injection)"], ["Billing PIN", "AB-123456789"], ["Status", "Completed"]]}
      title="Send Fax"
      next={<>Next<Glyph name="next" /></>}>
      {documents.map((document) => <div key={document.title} className={styles.doc}>
        <span className={styles.docIcon}><Glyph name={document.glyph} /></span>
        <span className={styles.docTitle}><b>{document.title}</b>{document.log && <small><Glyph name="up" />Hide logs</small>}</span>
        <span className={styles.to}><small>{document.to}</small><b>{document.number}</b></span>
        <span className={styles.send}><Glyph name="send" />{document.action}</span>
        {document.log && <span className={styles.log}><Glyph name="queued" /><b>Queued</b>1 Dec 2026, 10:42 AM</span>}
      </div>)}
    </AppointmentFlow>
  </AppScreen>;
}
