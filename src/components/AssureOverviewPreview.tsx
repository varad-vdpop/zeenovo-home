import AppScreen from "./AppScreen";
import styles from "./AssureOverviewPreview.module.css";

// The ZeeNovo Assure dashboard for the home "ZeeNovo Assure" product card, drawn from the product screen on the same app
// shell as every other product illustration: Assure's top bar and sidebar, the welcome header, "Needs your attention",
// practice assessments and platform updates. It runs off the card's right and bottom edges like a screenshot. Names
// and counts are sample data.

const icon = {
  plus: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5v8m-4-4h8",
  assessments: "M9 4h6v3H9zM7 5.5H5.5V20h13V5.5H17M8.5 12l2 2 4-4",
  sops: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
  meetings: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 8a5 5 0 0 1 10 0m2-8a3 3 0 1 0 0-6m1 14a5 5 0 0 0-3-4.6",
  incidents: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5v5m0 3h.01",
  team: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  refresh: "M20 11a8 8 0 0 0-14.7-4M4 4v4h4m-4 5a8 8 0 0 0 14.7 4M20 20v-4h-4",
  warning: "M12 4 2.5 20h19L12 4Zm0 6v4m0 3h.01",
  chevron: "m9.5 6 6 6-6 6",
  arrow: "M5 12h14M13 6l6 6-6 6",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

export default function AssureOverviewPreview() {
  return <div className="assure-dashboard">
    <AppScreen className={styles.panel} app="assure" active="Dashboard" crumbs={["Home"]} initials="VP"
      label="ZeeNovo Assure dashboard: items that need attention, practice assessments and platform updates">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}><i />Your compliance workspace</p>
          <p className={styles.welcome}>Welcome back, Pharmacy!</p>
          <p className={styles.sub}>Here are the items that need your attention today.</p>
        </div>
        <div className={styles.actions}>
          <span><Glyph name="plus" />Report an incident</span>
          <span><Glyph name="assessments" />Pharmacy Assessments</span>
        </div>
      </div>

      <div className={styles.grid}>
        <section className={styles.card}>
          <div className={styles.cardHead}>
            <p><Glyph name="sops" />Needs your attention</p>
            <span className={styles.count}>2 open</span>
          </div>
          <p className={styles.cardSub}>Open SOP training, incident reports and CQI follow-ups across your pharmacy.</p>
          <div className={styles.items}>
            <div className={styles.item}>
              <span className={styles.itemIcon}><Glyph name="meetings" /></span>
              <div><b>Monthly CQI meeting</b><small>CQI follow-up scheduled, not yet complete</small></div>
              <span className={styles.overdue}><Glyph name="warning" />Overdue by 3 days</span>
              <Glyph name="chevron" />
            </div>
            <div className={styles.item}>
              <span className={styles.itemIcon}><Glyph name="incidents" /></span>
              <div><b>Incident INC-0214</b><small>Draft incident report waiting to be completed</small></div>
              <span className={styles.neutral}>No deadline</span>
              <Glyph name="chevron" />
            </div>
          </div>
          <span className={styles.link}>View all SOPs<Glyph name="arrow" /></span>
        </section>

        <div className={styles.side}>
          <section className={styles.oversight}>
            <p className={styles.oversightLabel}><Glyph name="team" />Team oversight</p>
            <p className={styles.oversightTitle}>Practice assessments</p>
            <p className={styles.oversightSub}>See who is complete, overdue, or needs follow-up training.</p>
            <div className={styles.oversightFoot}>
              <span><b>6</b> complete <b>1</b> overdue</span>
              <span className={styles.oversightButton}>Open overview<Glyph name="arrow" /></span>
            </div>
          </section>
          <section className={styles.card}>
            <p className={styles.updatesTitle}><Glyph name="refresh" />Platform updates</p>
            <p className={styles.cardSub}>New SOPs and updates from the ZeeNovo library.</p>
            <div className={styles.update}><span className={styles.itemIcon}><Glyph name="sops" /></span><div><b>Technical SOPs</b><small>New SOP</small></div><Glyph name="chevron" /></div>
            <div className={styles.update}><span className={styles.itemIcon}><Glyph name="sops" /></span><div><b>Governance SOP manager</b><small>New SOP</small></div><Glyph name="chevron" /></div>
          </section>
        </div>
      </div>
    </AppScreen>
  </div>;
}
