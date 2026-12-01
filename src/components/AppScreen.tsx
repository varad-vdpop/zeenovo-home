import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./AppScreen.module.css";

// The ZeeNovo apps' chrome for product illustrations ("tab UI"), matched to the real products: the top bar and the
// sidebar with every item, in order. A screen names its app and the section it sits under; the shell draws the rest.
// Every size is in --u, which the screen sets on the class it passes in (one unit of its drawing grid). Phones show
// the same screen as desktops, scaled down.
//   portal:   ZeeNovo logo, breadcrumb, avatar. Sidebar: booking and prescriptions; Profile and Help & Support below.
//   clinical: ZeeNovo logo, Home › breadcrumb, "Go to ZeeNovo Assure", greeting and user icon. Sidebar, pharmacist's
//             side: Dashboard to Fax log; Settings and Help & Support below.
//   clinicalAdmin: the same top bar. Sidebar, admin side: the 14 Clinical sections; View
//             website and Help & Support below.
//   magistral: the flask mark with "Zeenovo / Magistral", Home › breadcrumb, the Clinical / Magistral / Assure switch and
//             the pharmacy's account. Sidebar: Dashboard to Patients, then the Operations, Records & compliance and
//             Pharmacy groups under their headings. The foot of the sidebar is left out.
//   assure:   ZeeNovo Assure logo and avatar only. Sidebar: the 9 Assure sections; the "Manage Clinical Appointments"
//             card and Help & Support below.

const icon = {
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-6 9a6 6 0 0 0 12 0M12 18v3",
  book: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm7 9v5m-2.5-2.5h5",
  list: "M9 4h6v3H9zM9 5.5H6v15h12v-15h-3M9 12h6m-6 4h4",
  rx: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
  pill: "M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7l-6 6ZM8.5 8.5l7 7",
  dashboard: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z",
  calendar: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  edit: "M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4",
  patients: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 8a5 5 0 0 1 10 0m2-8a3 3 0 1 0 0-6m1 14a5 5 0 0 0-3-4.6",
  review: "M9 4h6v3H9zM7 5.5H5.5V20h13V5.5H17M8.5 12l2 2 4-4",
  followup: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 10.5-6M16 19l2 2 4-4",
  megaphone: "M3 10v4h3l7 4V6L6 10H3Zm13-1a4 4 0 0 1 0 6",
  dose: "M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Zm-2 16a2 2 0 0 0 4 0",
  waitlist: "M5 6h14M5 12h14M5 18h9",
  services: "M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z",
  preferences: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 8a5 5 0 0 1 8-4m7 1v3m0 3v.01M17 16h4",
  settings: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm7.4 3a7.4 7.4 0 0 0-.1-1.2l2-1.6-2-3.4-2.4.9a7.6 7.6 0 0 0-2-1.2L14.5 3h-5l-.4 2.5a7.6 7.6 0 0 0-2 1.2l-2.4-.9-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-.9a7.6 7.6 0 0 0 2 1.2l.4 2.5h5l.4-2.5a7.6 7.6 0 0 0 2-1.2l2.4.9 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z",
  incidents: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5v5m0 3h.01",
  meetings: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 8a5 5 0 0 1 10 0m2-8a3 3 0 1 0 0-6m1 14a5 5 0 0 0-3-4.6",
  team: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  sops: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
  analytics: "M5 20V10m7 10V4m7 16v-7",
  billing: "M3 6h18v12H3zM3 10h18",
  help: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-2.5 7a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 17h.01",
  right: "m9 6 6 6-6 6",
  arrow: "M5 12h14M13 6l6 6-6 6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  menu: "M4 6h16M4 12h16M4 18h16",
  repeat: "M20 11a8 8 0 0 0-14.7-4M4 4v4h4m-4 5a8 8 0 0 0 14.7 4M20 20v-4h-4",
  fax: "M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z",
  flask: "M9 3h6m-5 0v6l-5 9.2A1.9 1.9 0 0 0 6.7 21h10.6a1.9 1.9 0 0 0 1.7-2.8L14 9V3M7.5 15h9",
  risk: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5v5m0 3h.01",
  box: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 18v-9m8-4.5L12 12 4 7.5",
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.3-.7-.7-2.3 2.6-2.6Z",
  dollar: "M12 3v18m4.5-13.5C16.5 6 14.5 5 12 5S7.5 6 7.5 8s2 2.6 4.5 3.2 4.5 1.3 4.5 3.3S14.5 19 12 19s-4.5-1-4.5-2.5",
  thermo: "M10 4a2 2 0 1 1 4 0v10.3a4 4 0 1 1-4 0V4Z",
  quality: "M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4",
} as const;

export type AppIcon = keyof typeof icon;
export type AppNavItem = readonly [label: string, icon: AppIcon];

function Glyph({ name }: { name: AppIcon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

// Each app's sidebar, item for item and in its order, from the product screens; add nothing to it.
export const portalNav: readonly AppNavItem[] = [["AI Voice Booking", "mic"], ["Book appointment", "book"], ["Appointments", "list"], ["Book Prescription", "rx"], ["Prescriptions", "pill"]];
// Clinical has two sides. The pharmacist's side, where visits, records and reviews happen, has the short sidebar; the
// admin side, where the pharmacy sets up services, billing and preferences, has the full one.
export const clinicalNav: readonly AppNavItem[] = [["Dashboard", "dashboard"], ["Appointments", "calendar"], ["Patients", "patients"], ["MedsCheck", "review"], ["Follow-ups", "repeat"], ["Fax log", "fax"]];
export const clinicalAdminNav: readonly AppNavItem[] = [
  ["Dashboard", "dashboard"], ["Communication", "megaphone"], ["Appointments", "edit"], ["Follow up", "followup"],
  ["Medication reviews", "review"], ["Dose reminders", "dose"], ["Patients", "team"], ["Prescriptions", "patients"],
  ["Waitlist", "waitlist"], ["Services", "services"], ["Billing", "billing"], ["Analytics", "analytics"],
  ["Preferences", "preferences"], ["Settings", "settings"],
];
// Magistral's sidebar comes in groups, each after the first under a small heading.
export const magistralNav: readonly { heading?: string; items: readonly AppNavItem[] }[] = [
  { items: [["Dashboard", "dashboard"], ["Rx & Compounding", "list"], ["Formulations", "flask"], ["Risk Assessment", "risk"], ["Batch Records", "review"], ["Patients", "patients"]] },
  { heading: "Operations", items: [["Ingredients & Stock", "box"], ["Equipment", "wrench"], ["Pricing & Billing", "dollar"]] },
  { heading: "Records & compliance", items: [["SOPs", "sops"], ["Logs", "thermo"], ["Quality", "quality"]] },
  { heading: "Pharmacy", items: [["Settings", "settings"]] },
];
export const assureNav: readonly AppNavItem[] = [["Dashboard", "dashboard"], ["Incidents", "incidents"], ["CQI Meetings", "meetings"], ["Pharmacy Assessments", "review"], ["Team assessments", "team"], ["SOPs", "sops"], ["Analytics", "analytics"], ["Billing", "billing"], ["Settings", "settings"]];

const apps = {
  portal: { nav: portalNav, bottom: [["Profile", "edit"], ["Help & Support", "help"]] as readonly AppNavItem[], logo: { src: "/assets/zeenovo-navbar-logo.svg", width: 143, height: 45 } },
  clinical: { nav: clinicalNav, bottom: [["Settings", "settings"], ["Help & Support", "help"]] as readonly AppNavItem[], logo: { src: "/assets/zeenovo-navbar-logo.svg", width: 143, height: 45 } },
  clinicalAdmin: { nav: clinicalAdminNav, bottom: [["Help & Support", "help"]] as readonly AppNavItem[], logo: { src: "/assets/zeenovo-navbar-logo.svg", width: 143, height: 45 } },
  magistral: { nav: magistralNav.flatMap((group) => group.items), bottom: [["Help & Support", "help"]] as readonly AppNavItem[], logo: { src: "/assets/zeenovo-navbar-logo.svg", width: 143, height: 45 } },
  assure: { nav: assureNav, bottom: [["Help & Support", "help"]] as readonly AppNavItem[], logo: { src: "/assets/ui-previews/assure-logo.png", width: 236, height: 72 } },
} as const;

export type AppName = keyof typeof apps;

type Props = {
  app: AppName;
  label: string;
  className: string;
  active: string;
  /** Portal and Clinical show a breadcrumb; Assure's top bar has none. */
  crumbs?: readonly string[];
  /** Portal and Assure show the user's initials. */
  initials?: string;
  /** On phones, show the page alone under a top bar with the menu button, without the sidebar (Magistral always does). */
  phonePage?: boolean;
  children: ReactNode;
};

export default function AppScreen({ app, label, className, active, crumbs = [], initials = "", phonePage = false, children }: Props) {
  const { nav, bottom, logo } = apps[app];
  const item = ([text, glyph]: AppNavItem) => <span key={text} className={`${styles.navItem} ${text === active ? styles.navOn : ""}`}><Glyph name={glyph} />{text}</span>;
  return <div className={styles.frame}>
    <div className={`${styles.screen} ${styles[app]} ${phonePage || app === "magistral" ? styles.phonePage : ""} ${className}`} role="img" aria-label={label}>
      <div className={styles.topbar}>
        <span className={styles.menu}><Glyph name="menu" /></span>
        {app === "magistral"
          ? <span className={styles.magistralLogo}><i><Glyph name="flask" /></i><span><b>Zeenovo<sup>®</sup></b><small>Magistral</small></span></span>
          : <Image className={styles.logo} src={logo.src} alt="" width={logo.width} height={logo.height} />}
        {app !== "assure" && crumbs.length > 0 && <span className={styles.crumbs}>{crumbs.map((crumb, index) => index < crumbs.length - 1
          ? <span key={crumb}>{crumb}<Glyph name="right" /></span>
          : <b key={crumb}>{crumb}</b>)}</span>}
        <span className={styles.topRight}>
          {app === "magistral"
            ? <><span className={styles.appSwitch}><span><Glyph name="services" />Clinical</span><b><Glyph name="flask" />Magistral</b><span><Glyph name="quality" />Assure</span></span><span className={styles.account}><i>NP</i><span><b>Northfield Pharmacy</b><small>Pharmacy account</small></span></span></>
            : app === "clinical" || app === "clinicalAdmin"
            ? <><span className={styles.switch}>Go to ZeeNovo Assure<Glyph name="arrow" /></span><span className={styles.hello}>Hi, Northfield Pharmacy</span><span className={styles.userIcon}><Glyph name="user" /></span></>
            : <span className={styles.avatar}>{initials}</span>}
        </span>
      </div>
      <div className={styles.sidebar}>
        <span className={styles.navTop}>
          {app === "magistral"
            ? magistralNav.map((group) => <span key={group.items[0][0]} className={styles.navGroup}>{group.heading && <small className={styles.navHeading}>{group.heading}</small>}{group.items.map(item)}</span>)
            : nav.map(item)}
        </span>
        <span className={styles.navBottom}>
          {app === "clinicalAdmin" && <span className={styles.viewWebsite}>View website</span>}
          {app === "assure" && <span className={styles.promo}><b>Manage Clinical Appointments</b><small>Book, reschedule, or cancel visits for minor ailments, vaccinations, prescriptions.</small><i>Go to ZeeNovo Clinical<Glyph name="arrow" /></i></span>}
          {bottom.map(item)}
        </span>
      </div>
      <div className={styles.main}>{children}</div>
    </div>
  </div>;
}
