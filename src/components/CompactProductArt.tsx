import styles from "./CompactProductArt.module.css";

// Illustrations for the home page's compact product cards, drawn from each card's heading and description until the
// final artwork arrives: ZeeNovo Enterprise (a pharmacy group's network dashboard and its one inbox) and ZeeNovo
// Central (patients finding a ZeeNovo pharmacy by service and location, then booking). Names and figures are sample
// data.

const icon = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4",
  pin: "M19 10c0 4.9-5.3 9.9-6.4 10.9a.9.9 0 0 1-1.2 0C10.3 19.9 5 14.9 5 10a7 7 0 0 1 14 0Zm-7 2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2",
  inbox: "M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6l2-8Z",
  check: "m6 12.5 4 4 8-9",
  network: "M12 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm14 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM12 5v6m0 0-6 8m6-8 6 8",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

const stores = [["Downtown", 92], ["Westside", 74], ["Northfield", 66], ["Lakeview", 48]] as const;

export function EnterpriseArt() {
  return <div className={styles.frame}>
    <div className={styles.panel} role="img" aria-label="A pharmacy group's network dashboard: visits and follow-up rate across 12 pharmacies, bookings by location, and a network update in the shared inbox read by 11 of 12 stores">
      <div className={styles.head}>
        <span className={styles.badgeIcon}><Glyph name="network" /></span>
        <div><b>Northfield Health Group</b><small>12 pharmacies · This month</small></div>
      </div>
      <div className={styles.stats}>
        <span><small>Visits</small><b>1,284</b></span>
        <span><small>Follow-up rate</small><b>91%</b></span>
        <span><small>Inbox</small><b>3 new</b></span>
      </div>
      <div className={styles.card}>
        <p className={styles.cardTitle}>Bookings by location</p>
        <ul className={styles.bars}>{stores.map(([name, value]) => <li key={name}><span>{name}</span><i><em style={{ width: `${value}%` }} /></i></li>)}</ul>
      </div>
      <div className={styles.message}>
        <span className={styles.messageIcon}><Glyph name="inbox" /></span>
        <div><b>Flu clinic hours for December</b><small>Sent to all 12 pharmacies</small></div>
        <span className={styles.read}><Glyph name="check" />11 of 12 read</span>
      </div>
    </div>
  </div>;
}

const pharmacies = [
  { name: "Northfield Pharmacy", distance: "0.8 km", next: "Today, 2:30 pm" },
  { name: "Lakeview Pharmacy", distance: "1.4 km", next: "Today, 4:15 pm" },
  { name: "Westside Pharmacy", distance: "2.1 km", next: "Tomorrow, 9:00 am" },
] as const;

export function CentralArt() {
  return <div className={styles.frame}>
    <div className={styles.panel} role="img" aria-label="ZeeNovo Central: a patient searching for a minor ailment visit near Toronto, with three nearby ZeeNovo pharmacies, their distance and next open time, each with a book button">
      <div className={styles.searchRow}>
        <span className={styles.field}><Glyph name="search" />Minor ailment</span>
        <span className={styles.field}><Glyph name="pin" />Toronto, ON</span>
      </div>
      <div className={styles.map} aria-hidden="true">
        <i className={styles.road} style={{ top: "38%" }} /><i className={styles.roadV} style={{ left: "44%" }} />
        <span className={`${styles.mapPin} ${styles.mapPinOn}`} style={{ left: "30%", top: "24%" }}><Glyph name="pin" /></span>
        <span className={styles.mapPin} style={{ left: "62%", top: "48%" }}><Glyph name="pin" /></span>
        <span className={styles.mapPin} style={{ left: "80%", top: "16%" }}><Glyph name="pin" /></span>
      </div>
      <ul className={styles.results}>
        {pharmacies.map((pharmacy, index) => <li key={pharmacy.name} className={index === 0 ? styles.resultOn : ""}>
          <div><b>{pharmacy.name}</b><small><Glyph name="pin" />{pharmacy.distance}<Glyph name="clock" />{pharmacy.next}</small></div>
          <span className={styles.book}>Book</span>
        </li>)}
      </ul>
    </div>
  </div>;
}
