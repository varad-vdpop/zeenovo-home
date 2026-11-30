import AppScreen from "./AppScreen";
import styles from "./InjectionSeriesPreview.module.css";

// A patient's injection series in ZeeNovo Clinical, for the Prescriptions and Injections page's "Injection schedules
// that keep themselves" section: each dose of the series and where it stands (given, booked, reminder scheduled), and
// the record of the dose given. DIN, lot and names are sample data.

const icon = {
  check: "m6 12.5 4 4 8-9",
  calendar: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm18 2-10 7L2 6",
  syringe: "m18 2 4 4m-6-2 4 4M9 11l4 4m-7 3-4 4m3-7 8-8 5 5-8 8H5v-5Z",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

const doses = [
  { dose: "Dose 1", note: "Given Nov 3, 10:20 am", status: "Given", tone: "given", glyph: "check" },
  { dose: "Dose 2", note: "Booked Dec 1, 10:00 am", status: "Booked", tone: "booked", glyph: "calendar" },
  { dose: "Dose 3", note: "Reminder email sends Dec 22", status: "Scheduled", tone: "scheduled", glyph: "mail" },
] as const;

const record = [["DIN", "00521515"], ["Lot", "B12-4471"], ["Expiry", "2027-08"], ["Route", "Intramuscular"], ["Site", "Left deltoid"], ["Given by", "A. Kaur, RPh"]] as const;

export default function InjectionSeriesPreview() {
  return <AppScreen className={styles.panel} app="clinical" active="Patients" crumbs={["Home", "Patients", "Sarah Johnson", "Injections"]}
    label="A patient's vitamin B12 injection series in ZeeNovo Clinical: dose 1 given with its DIN, lot, expiry, route and site recorded, dose 2 booked, and a reminder email scheduled for dose 3">
    <div className={styles.head}>
      <span className={styles.headIcon}><Glyph name="syringe" /></span>
      <div><b>Vitamin B12 injection</b><small>Sarah Johnson · Series of 3 · every 4 weeks</small></div>
    </div>

    <ol className={styles.doses}>
      {doses.map((dose) => <li key={dose.dose}>
        <span className={`${styles.doseIcon} ${styles[dose.tone]}`}><Glyph name={dose.glyph} /></span>
        <span className={styles.doseText}><b>{dose.dose}</b><small>{dose.note}</small></span>
        <i className={`${styles.badge} ${styles[dose.tone]}`}>{dose.status}</i>
      </li>)}
    </ol>

    <section className={styles.card}>
      <p className={styles.cardTitle}>Dose 1 record</p>
      <dl className={styles.record}>{record.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  </AppScreen>;
}
