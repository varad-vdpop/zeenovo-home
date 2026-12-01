import AppScreen from "./AppScreen";
import AppointmentFlow, { injectionSteps } from "./AppointmentFlow";
import styles from "./InjectionSeriesPreview.module.css";

// A medicine injection appointment in ZeeNovo Clinical at its last step, Dose Reminders, for the Prescriptions and
// Injections page's "Injection schedules that keep themselves" section: the series' doses with their dates and status
// (the first given, the next two scheduled), and the notes field. Names, dates and numbers are sample data.

const icon = {
  bell: "M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Zm-2 16a2 2 0 0 0 4 0",
  plus: "M12 5v14M5 12h14",
  check: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-4 9 3 3 5-6",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4.5V12l3 2",
  trash: "M5 7h14M10 7V5h4v2m-7 0 1 13h8l1-13",
  skip: "M5 6v12m5-12 8 6-8 6V6Z",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

// Prolia is given every 6 months.
const doses = [
  { dose: "Dose 1", date: "2 Jun 2026", status: "Completed" },
  { dose: "Dose 2", date: "2 Dec 2026", status: "Scheduled" },
  { dose: "Dose 3", date: "2 Jun 2027", status: "Scheduled" },
] as const;

export default function InjectionSeriesPreview() {
  return <AppScreen className={styles.panel} app="clinicalAdmin" phonePage active="Appointments" crumbs={["Home", "Appointments", "Sarah Johnson"]}
    label="A Prolia injection appointment in ZeeNovo Clinical at its Dose Reminders step: dose 1 completed on 2 June 2026, and doses 2 and 3 scheduled for 2 December 2026 and 2 June 2027">
    <AppointmentFlow
      steps={injectionSteps}
      done={["Profile", "Patient screening", "Family Physician", "Medicine injection details", "Monitoring", "Complete"]}
      current="Dose Reminders"
      summary={[["Patient", "Sarah Johnson (41yrs)"], ["Service", "Prolia Injection"], ["Status", "Completed"], ["Slot", "10:15–10:30am (2 June 2026)"]]}
      title={<><Glyph name="bell" />Dose reminders</>}
      titleAction={<span className={styles.add}><Glyph name="plus" />Add dose</span>}
      next={<><Glyph name="skip" />Next Appointment</>}>
      <div className={styles.table}>
        <span className={styles.thead}><span>Reminder</span><span>Date</span><span>Status</span><span>Actions</span></span>
        {doses.map((dose) => <span key={dose.dose} className={styles.trow}>
          <b>{dose.dose}</b>
          <span>{dose.date}</span>
          <span><i className={dose.status === "Completed" ? styles.completed : styles.scheduled}><Glyph name={dose.status === "Completed" ? "check" : "clock"} />{dose.status}</i></span>
          <span className={styles.trash}>{dose.status === "Scheduled" && <Glyph name="trash" />}</span>
        </span>)}
      </div>
      <div className={styles.notes}>
        <small>Additional notes</small>
        <span className={styles.textarea} />
        <small className={styles.counter}>0/256</small>
      </div>
    </AppointmentFlow>
  </AppScreen>;
}
