import AppScreen from "./AppScreen";
import styles from "./ServiceDetailPreview.module.css";

// One service's settings in ZeeNovo Clinical, redrawn from the product for the Appointments page's "Control what
// patients can book" section: the service's public booking link, whether it shows on the website and takes a waitlist,
// its automatic follow-up, and the buttons to deactivate or save it. Services sit on the admin side of Clinical, so
// the screen uses that sidebar. The pharmacy and its link are sample data.

const icon = {
  service: "M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 8v5m0-8h.01",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  chevron: "m6 9 6 6 6-6",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

export default function ServiceDetailPreview() {
  return <AppScreen className={styles.panel} app="clinicalAdmin" active="Services" crumbs={["Home", "Services", "Allergic Rhinitis"]}
    label="The Allergic Rhinitis service in ZeeNovo Clinical: its public booking link to copy, shown on the website with the waitlist on, automatic follow-up three days after the visit, and buttons to deactivate or save the service">
    <div className={styles.cols}>
      <section className={styles.card}>
        <div className={styles.title}><span className={styles.titleIcon}><Glyph name="service" /></span><b>Allergic Rhinitis</b></div>

        <div className={styles.link}>
          <div className={styles.linkHead}>
            <span className={styles.linkIcon}><Glyph name="link" /></span>
            <span><b>Public link for Allergic Rhinitis</b><small>https://northfieldpharmacy.zeenovo.tech/service/allergic-rhinitis</small></span>
          </div>
          <div className={styles.linkFoot}>
            <p><Glyph name="info" />Copy the link to share on your website, social media, or directly with patients for service or appointment booking.</p>
            <span className={styles.copy}><Glyph name="copy" />Copy link</span>
          </div>
        </div>

        <p className={styles.line}><b>Category:</b> Minor Ailment</p>
        <div className={styles.field}><b className={styles.lineLabel}>Description:</b><span className={`${styles.input} ${styles.muted}`}>Assessment and treatment for seasonal allergy symptoms.</span></div>

        <div className={styles.grid}>
          <span className={styles.field}><small>Minimum age*</small><span className={styles.input}>12</span></span>
          <span className={styles.field}><small>Enable Waitlist*</small><span className={`${styles.input} ${styles.muted}`}>Yes<Glyph name="chevron" /></span></span>
          <span className={styles.field}><small>Show On Website*</small><span className={`${styles.input} ${styles.muted}`}>Yes<Glyph name="chevron" /></span></span>
        </div>
      </section>

      <div className={styles.side}>
        <section className={`${styles.card} ${styles.followup}`}>
          <p className={styles.followupHead}>Automated follow-up</p>
          <div className={styles.followupBody}>
            <p className={styles.note}>Automated follow-ups are enabled for this service.</p>
            <span className={styles.field}><small>First follow-up after (days)</small><span className={styles.input}>3 days</span></span>
            <p className={styles.retries}>Retries every 2 days, up to 2 attempts.<small>Set by ZeeNovo admin.</small></p>
          </div>
        </section>
        <div className={styles.actions}><span>Deactivate</span><span>Save</span></div>
      </div>
    </div>
  </AppScreen>;
}
