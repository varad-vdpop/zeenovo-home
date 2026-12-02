import styles from "./CompactProductArt.module.css";

// Illustration for the home page's ZeeNovo Central card, drawn from its heading and description until the final
// artwork arrives: patients finding a ZeeNovo pharmacy by service and location, then booking. Names and figures are
// sample data. (The Enterprise card shows the real dashboard, EnterpriseScreens.)

const icon = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4",
  pin: "M19 10c0 4.9-5.3 9.9-6.4 10.9a.9.9 0 0 1-1.2 0C10.3 19.9 5 14.9 5 10a7 7 0 0 1 14 0Zm-7 2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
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
