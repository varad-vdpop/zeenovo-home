import styles from "./CentralPreview.module.css";

// The ZeeNovo Central directory, redrawn from the live site (central.zeenovo.tech): the "Find a pharmacy" search and
// a city row of pharmacy cards, each with its map tile and initials. Used by the home Central card and the Central
// page. Layout, wording and colours follow the live page; the pharmacies and their addresses are sample data.

const icons = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4" /></>,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  left: <path d="m15 6-6 6 6 6" />,
  right: <path d="m9 6 6 6-6 6" />,
} as const;

function Glyph({ name }: { name: keyof typeof icons }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icons[name]}</svg>;
}

type Tile = { tint: string; lines: number };
const tiles: Tile[] = [
  { tint: "linear-gradient(140deg, #eef3f8, #e0e9f2)", lines: -23 },
  { tint: "linear-gradient(140deg, #eef4ee, #e2ece3)", lines: 18 },
  { tint: "linear-gradient(140deg, #f7f1e8, #efe5d6)", lines: 74 },
  { tint: "linear-gradient(140deg, #f1effa, #e6e2f5)", lines: -52 },
];

const pharmacies = [
  { name: "Northfield Pharmacy", initials: "NP", address: "120 King St W, Toronto, ON" },
  { name: "Lakeview Pharmacy", initials: "LP", address: "45 Queen St E, Toronto, ON" },
  { name: "Westside Pharmacy", initials: "WP", address: "880 Bloor St W, Toronto, ON" },
  { name: "Harbour Pharmacy", initials: "HP", address: "12 Front St E, Toronto, ON" },
] as const;

const nearby = [
  { name: "Riverbend Pharmacy", initials: "RP", address: "300 Main St, Mississauga, ON" },
  { name: "Elm Grove Pharmacy", initials: "EG", address: "1 Elm Dr W, Mississauga, ON" },
  { name: "Clearwater Pharmacy", initials: "CP", address: "75 Lakeshore Rd, Mississauga, ON" },
  { name: "Cedar Park Pharmacy", initials: "CP", address: "220 Dundas St, Mississauga, ON" },
] as const;

function MapTile({ tile }: { tile: Tile }) {
  return (
    <span className={styles.tile} style={{ background: tile.tint }}>
      <svg viewBox="0 0 100 75" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className={styles.streets}>
        <g transform={`rotate(${tile.lines} 50 37.5)`}>
          <line x1="-40" y1="20" x2="140" y2="20" strokeWidth="3.2" />
          <line x1="-40" y1="9" x2="140" y2="9" strokeWidth="1.2" />
          <line x1="-40" y1="58" x2="140" y2="58" strokeWidth="2" />
          <line x1="34" y1="-40" x2="34" y2="120" strokeWidth="2.4" />
          <line x1="78" y1="-40" x2="78" y2="120" strokeWidth="1.2" />
        </g>
      </svg>
    </span>
  );
}

function Row({ city, count, items, offset = 0 }: { city: string; count: string; items: readonly { name: string; initials: string; address: string }[]; offset?: number }) {
  return (
    <div className={styles.row}>
      <div className={styles.rowHead}>
        <div>
          <div className={styles.rowTitle}>Pharmacies in {city}<span className={styles.go}><Glyph name="arrow" /></span></div>
          <div className={styles.count}>{count}</div>
        </div>
        <span className={styles.pager}><span className={styles.pageOff}><Glyph name="left" /></span><span><Glyph name="right" /></span></span>
      </div>
      <ul className={styles.cards}>
        {items.map((pharmacy, index) => (
          <li key={pharmacy.name}>
            <span className={styles.photo}>
              <MapTile tile={tiles[(index + offset) % tiles.length]} />
              <b className={styles.initials}>{pharmacy.initials}</b>
            </span>
            <b className={styles.name}>{pharmacy.name}</b>
            <small>{pharmacy.address}</small>
            <small className={styles.contact}>Contact details</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** `plain` drops the cropped glass frame, for a parent that draws its own frame; `rows` adds a second city;
 *  `tight` trims the air around the nav and search so the cards show in a short card; `units` is how many design
 *  units span the drawing (fewer draws everything larger; a parent can set --central-base instead). It always keeps the
 *  desktop layout, scaled to its width, like every other app screen on the site. */
export default function CentralPreview({ plain = false, tight = false, rows = 1, units }: { plain?: boolean; tight?: boolean; rows?: 1 | 2; units?: number }) {
  return (
    <div className={`${styles.frame} ${plain ? styles.plain : ""}`} role="img"
      aria-label="ZeeNovo Central, the public pharmacy directory: a search for a service, city, pharmacy or address, and a row of nearby pharmacies with their addresses">
      <div className={`${styles.window} ${tight ? styles.tight : ""}`} style={units ? ({ "--central-base": units } as React.CSSProperties) : undefined}>
        <div className={styles.nav}>
          {/* eslint-disable-next-line @next/next/no-img-element -- scaled with the drawing, in container units */}
          <img className={styles.logo} src="/assets/zeenovo-navbar-logo.svg" alt="" width={143} height={45} />
          <span className={styles.list}>List your pharmacy</span>
        </div>

        <div className={styles.hero}>
          <div className={styles.title}>Find a pharmacy</div>
          <div className={styles.lede}>5,408 pharmacies across Canada. Book online with the ones on ZeeNovo.</div>
          <div className={styles.search}>
            <span><small>Search</small>A service, city, pharmacy or address</span>
            <span className={styles.searchButton}><Glyph name="search" /></span>
          </div>
        </div>

        <Row city="Toronto" count="532 pharmacies" items={pharmacies} />
        {rows === 2 && <Row city="Mississauga" count="316 pharmacies" items={nearby} offset={1} />}
      </div>
    </div>
  );
}
