import AppScreen from "./AppScreen";
import styles from "./RxQueuePreview.module.css";

// ZeeNovo Clinical's prescription requests, for the Prescriptions and Injections page's "Status on every request"
// section: website and Patient Portal requests in one queue, each with its type, where it came from and its status.
// Prescriptions sits on the admin side of Clinical, so the screen uses that sidebar. Names and times are sample data.

const icon = {
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z",
  portal: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

const filters = [["All", 14], ["New", 3], ["In progress", 5], ["Ready", 4], ["Completed", 2]] as const;

const requests = [
  { name: "Priya Shah", type: "Refill", source: "Portal", received: "Today, 9:12 am", status: "New", tone: "new" },
  { name: "Daniel Wong", type: "Renewal", source: "Website", received: "Today, 8:47 am", status: "In progress", tone: "progress" },
  { name: "Margaret Chen", type: "Transfer", source: "Website", received: "Yesterday, 4:20 pm", status: "In progress", tone: "progress" },
  { name: "Robert Singh", type: "New prescription", source: "Portal", received: "Yesterday, 11:05 am", status: "Ready", tone: "ready" },
  { name: "Aisha Rahman", type: "Refill", source: "Portal", received: "Dec 8, 2:31 pm", status: "Completed", tone: "done" },
] as const;

export default function RxQueuePreview() {
  return <AppScreen className={styles.panel} app="clinicalAdmin" active="Prescriptions" crumbs={["Home", "Prescriptions"]}
    label="Prescription requests in ZeeNovo Clinical: refill, renewal, transfer and new prescription requests from the website and the Patient Portal in one queue, each marked new, in progress, ready or completed">
    <div className={styles.head}>
      <div><b>Prescription requests</b><small>From your website and the Patient Portal.</small></div>
      <span className={styles.search}><Glyph name="search" />Search patient</span>
    </div>

    <span className={styles.filters}>{filters.map(([label, count], index) => <i key={label} className={index === 0 ? styles.filterOn : ""}>{label}<em>{count}</em></i>)}</span>

    <div className={styles.table}>
      <div className={styles.tableHead}><span>Patient</span><span>Status</span><span>Request</span><span>From</span></div>
      {requests.map((request) => <div key={request.name} className={styles.row}>
        <span><b>{request.name}</b><small>{request.received}</small></span>
        <span className={styles.state}><i className={`${styles.status} ${styles[request.tone]}`}>{request.status}</i></span>
        <span className={styles.type}>{request.type}</span>
        <span className={styles.source}><Glyph name={request.source === "Portal" ? "portal" : "globe"} />{request.source}</span>
      </div>)}
    </div>
  </AppScreen>;
}
