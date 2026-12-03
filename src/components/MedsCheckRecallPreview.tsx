import AppScreen from "./AppScreen";
import styles from "./MedsCheckRecallPreview.module.css";

// ZeeNovo Clinical's Medication reviews list, redrawn from the product for the Medication Review page's "Bring
// patients back when they're due" section: the note that due patients are emailed on their due date, search and
// filters, and each patient's review with its due or appointment date, status and actions. Names and dates are
// sample data.

const icon = {
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 8v5m0-8h.01",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4",
  chevron: "m6 9 6 6 6-6",
  plus: "M12 5v14M5 12h14",
  refresh: "M20 11a8 8 0 0 0-14.7-4M4 4v4h4m-4 5a8 8 0 0 0 14.7 4M20 20v-4h-4",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

const reviews = [
  { initials: "MC", name: "Margaret Chen", dob: "14 Mar 1951", service: "MedsCheck Annual", date: "18 Dec 2026, 10:00 AM", status: "Booked" },
  { initials: "RS", name: "Robert Singh", dob: "02 Jul 1958", service: "Diabetes Annual", date: "18 Dec 2026, 2:30 PM", status: "Booked" },
  { initials: "LO", name: "Linda Okafor", dob: "27 Jan 1946", service: "MedsCheck Follow-up", date: "10 Dec 2026, 11:15 AM", status: "Completed" },
  { initials: "JW", name: "James Wilson", dob: "09 Oct 1949", service: "MedsCheck Annual", date: "04 Jan 2027", status: "Upcoming" },
  { initials: "AR", name: "Aisha Rahman", dob: "21 May 1963", service: "Diabetes Education", date: "09 Jan 2027", status: "Upcoming" },
  { initials: "DW", name: "Daniel Wong", dob: "30 Nov 1955", service: "MedsCheck at Home", date: "15 Jan 2027", status: "Upcoming" },
] as const;

export default function MedsCheckRecallPreview() {
  return <AppScreen className={styles.panel} app="clinicalAdmin" active="Medication reviews" crumbs={["Home", "Medication reviews"]}
    label="The Medication reviews list in ZeeNovo Clinical: patients in the due-date queue are emailed on their due date, and each patient's review shows as booked, completed or upcoming, with actions to open the appointment or book">
    <p className={styles.notice}><Glyph name="info" />Patients in the due-date queue are emailed automatically on their review due date. Booked appointments also appear here.</p>

    <div className={styles.toolbar}>
      <span className={styles.field}><small>Search</small><span className={`${styles.input} ${styles.search}`}><Glyph name="search" /><span>Search patient or service…</span></span></span>
      <span className={styles.field}><small>Status</small><span className={styles.input}>All statuses<Glyph name="chevron" /></span></span>
      <span className={styles.field}><small>Sort by</small><span className={styles.input}>Date: earliest first<Glyph name="chevron" /></span></span>
      <span className={styles.buttons}>
        <span className={styles.iconButton}><Glyph name="refresh" /></span>
        <span className={styles.outline}><Glyph name="plus" />Add patient to queue</span>
        <span className={styles.primary}><Glyph name="plus" />Book Medication Review</span>
      </span>
    </div>

    <div className={styles.table}>
      <div className={styles.tableHead}><span>Patient</span><span>Service</span><span>Due / appointment date</span><span>Status</span><span>Actions</span></div>
      {reviews.map((review) => <div key={review.name} className={styles.row}>
        <span className={styles.patient}><i>{review.initials}</i><span><b>{review.name}</b><small>Date of birth: {review.dob}</small></span></span>
        <span className={styles.cell}>{review.service}</span>
        <span className={styles.cell}>{review.date}</span>
        <span><em className={`${styles.status} ${styles[review.status.toLowerCase()]}`}>{review.status}</em></span>
        <span className={styles.actions}>{review.status === "Upcoming"
          ? <><i>Book</i><i>Edit</i><i className={styles.cancel}>Cancel entry</i></>
          : <i>Open appointment</i>}</span>
      </div>)}
      <div className={styles.foot}><small>6 matching reviews</small><span>Previous<i>1 of 1</i>Next</span></div>
    </div>
  </AppScreen>;
}
