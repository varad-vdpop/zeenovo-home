import Image from "next/image";
import { useId, type ReactNode } from "react";
import styles from "./EnterpriseScreens.module.css";

// Screens from the ZeeNovo Enterprise dashboard, drawn the way the app draws them: the sidebar with the ZeeNovo logo
// and the Enterprise tag, then the page. Overview is the network report; Programs is its programs section; Network
// and Communication are the pharmacies pages. Pharmacy names, people and figures are sample data.

const icon = {
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  bars: "M4 20h16M7 16v-5M11 16V6M15 16v-8M19 16v-3",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  book: "M3 5.5C5.5 4.5 8.5 4.5 12 6c3.5-1.5 6.5-1.5 9-.5V19c-2.5-1-5.5-1-9 .5-3.5-1.5-6.5-1.5-9-.5zM12 6v13.5",
  building: "M4 20V8l8-4 8 4v12M4 20h16M9 20v-5h6v5M8 10h.01M12 10h.01M16 10h.01",
  megaphone: "M4 10v4h3l7 4V6L7 10zM17.5 9a4 4 0 0 1 0 6M7 14l1.5 6",
  team: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5a6 6 0 0 1 3 5.5",
  palette: "M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.8 0-1 .8-1.5 1.8-1.5H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8ZM7.5 11h.01M10 7.5h.01M14.5 7.5h.01",
  history: "M3.5 12a8.5 8.5 0 1 0 2.5-6M3.5 4v4h4M12 8v4.5l3 2",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9.5a2.5 2.5 0 0 1 4.8 1c0 1.7-2.3 2-2.3 3.5M12 17h.01",
  updown: "m8 9 4-4 4 4M8 15l4 4 4-4",
  shield: "M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3ZM9 12l2 2 4-4",
  down: "m6 9 6 6 6-6",
  up: "M12 19V5M6 11l6-6 6 6",
  arrowDown: "M12 5v14M6 13l6 6 6-6",
  dash: "M6 12h12",
  store: "M4 20V9h16v11M4 9l2-5h12l2 5M9 20v-5h6v5M8 12.5h1M15 12.5h1",
  clipboard: "M9 4h6v3H9zM7 5.5H5.5V21h13V5.5H17M9 13l2 2 4-4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2",
  plus: "M12 5v14M5 12h14",
  search: "m20 20-4.5-4.5M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  dotted: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8.5 12.5l2.3 2.3 4.7-5",
  pause: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM10 9v6M14 9v6",
  more: "M6 12h.01M12 12h.01M18 12h.01",
  pen: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
  trash: "M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13",
  left: "m14.5 6-6 6 6 6",
  right: "m9.5 6 6 6-6 6",
  message: "M4 5h16v11H9l-5 4zM8 9h8M8 12.5h5",
  send: "M4 12 20 4l-6 16-3-7z",
  arrow: "M5 12h14M13 6l6 6-6 6",
} as const;

type GlyphName = keyof typeof icon;
function Glyph({ name }: { name: GlyphName }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

const nav: { heading: string; items: [string, GlyphName][] }[] = [
  { heading: "Reports", items: [["Overview", "grid"], ["Programs", "bars"], ["Locations", "pin"], ["Methodology", "book"]] },
  { heading: "Pharmacies", items: [["Network", "building"], ["Communication", "megaphone"]] },
  { heading: "Settings", items: [["Team", "team"], ["Brand", "palette"], ["Report activity", "history"]] },
];

/** The dashboard shell: the sidebar with the logo, the three nav groups and the account at the foot, then the page. */
function EnterpriseScreen({ active, label, className = "", children }: { active: string; label: string; className?: string; children: ReactNode }) {
  return <div className={styles.frame}>
    <div className={`${styles.screen} ${className}`} role="img" aria-label={label}>
      <div className={styles.sidebar}>
        <span className={styles.brand}><Image src="/assets/zeenovo-navbar-logo.svg" alt="" width={143} height={45} /><i>Enterprise</i></span>
        <span className={styles.nav}>
          {nav.map((group) => <span key={group.heading} className={styles.navGroup}>
            <small>{group.heading}</small>
            {group.items.map(([text, glyph]) => <span key={text} className={`${styles.navItem} ${text === active ? styles.navOn : ""}`}><Glyph name={glyph} />{text}</span>)}
          </span>)}
        </span>
        <span className={styles.navFoot}>
          <span className={styles.navItem}><Glyph name="help" />Help &amp; Support</span>
          <span className={styles.account}><i>A</i><span><b>Anika Patel</b><small>Northfield Health Group</small></span><Glyph name="updown" /></span>
        </span>
      </div>
      <div className={styles.main}>{children}</div>
    </div>
  </div>;
}

/* Sparklines: a smooth line through the month's values, the whole area under it shaded, and a dot on the last value. */
function curve(points: [number, number][]) {
  const f = (n: number) => Math.round(n * 10) / 10;
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i], p1 = points[i], p2 = points[i + 1], p3 = points[i + 2] ?? p2;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

function Spark({ values }: { values: number[] }) {
  const points = values.map((value, index): [number, number] => [2 + (index / (values.length - 1)) * 96, 26 - value * 20]);
  const last = points[points.length - 1];
  // Each chart has its own gradient id: a shared id breaks every chart's fill when the first one sits in a hidden screen.
  const fade = "entSparkFade" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return <svg className={styles.spark} viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs><linearGradient id={fade} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c9b8f5" stopOpacity=".5" /><stop offset="1" stopColor="#c9b8f5" stopOpacity="0" /></linearGradient></defs>
    <path className={styles.sparkArea} style={{ fill: `url(#${fade})` }} d={`${curve(points)} L${last[0]} 30 L${points[0][0]} 30 Z`} />
    <path className={styles.sparkLine} d={curve(points)} />
    {/* Zero-length round-capped strokes that do not scale, so the dot stays round however tall the chart is drawn. */}
    <path className={styles.sparkRing} d={`M${last[0]} ${last[1]}h0`} />
    <path className={styles.sparkDot} d={`M${last[0]} ${last[1]}h0`} />
  </svg>;
}

type Trend = { dir: "up" | "down" | "flat"; text: string };
const kpis: { label: string; value: string; trend: Trend; values: number[]; foot?: string }[] = [
  { label: "Active pharmacies", value: "15", trend: { dir: "flat", text: "0%" }, values: [0.1, 0.1, 0.1, 0.1, 0.3, 0.3, 0.3, 0.5, 0.5, 0.9, 0.9, 0.9], foot: "Of 16 members" },
  { label: "Clinical services completed", value: "2,224", trend: { dir: "up", text: "18%" }, values: [0.15, 0.12, 0.12, 0.13, 0.13, 0.14, 0.15, 0.16, 0.17, 0.2, 0.75, 0.95] },
  { label: "Unique patients served", value: "1,499", trend: { dir: "up", text: "12%" }, values: [0.15, 0.1, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.17, 0.2, 0.75, 0.92] },
  { label: "Estimated service value", value: "$42,080", trend: { dir: "up", text: "15%" }, values: [0.14, 0.12, 0.13, 0.12, 0.14, 0.15, 0.14, 0.16, 0.18, 0.2, 0.7, 0.92], foot: "An estimate, not claims" },
  { label: "Appointment completion", value: "88%", trend: { dir: "down", text: "0.9 pts" }, values: [0.35, 0.65, 0.45, 0.55, 0.45, 0.5, 0.65, 0.35, 0.4, 0.2, 0.6, 0.55], foot: "2,224 of 2,526 past appointments" },
  { label: "Follow-up completion", value: "83.7%", trend: { dir: "up", text: "1.3 pts" }, values: [0.6, 0.65, 0.75, 0.15, 0.6, 0.75, 0.45, 0.6, 0.5, 0.55, 0.6, 0.72] },
  { label: "Confirmed positive outcomes", value: "86.3%", trend: { dir: "down", text: "0.8 pts" }, values: [0.6, 0.1, 0.55, 0.3, 0.6, 0.5, 0.3, 0.45, 0.15, 0.5, 0.85, 0.8], foot: "549 of 636 valid responses" },
];

function TrendChip({ trend }: { trend: Trend }) {
  return <span className={`${styles.trend} ${styles[trend.dir]}`}><Glyph name={trend.dir === "up" ? "up" : trend.dir === "down" ? "arrowDown" : "dash"} />{trend.text}</span>;
}

/** Overview: the summary sentence, the period filter, and the eight network measures with their trends. */
export function EnterpriseOverview() {
  return <EnterpriseScreen active="Overview" className={styles.overview}
    label="The ZeeNovo Enterprise overview: across the network, 15 of 16 pharmacies completed 2,224 services in November, 18% more than October, with measures for active pharmacies, services, unique patients, estimated service value, appointment and follow-up completion, positive outcomes and module adoption">
    <div className={styles.pageHead}>
      <span>
        <b className={styles.title}>Overview</b>
        <small className={styles.note}><Glyph name="shield" />Results are aggregate and de-identified, and are subject to a minimum reporting threshold of 10. <u>How figures are counted</u></small>
      </span>
      <span className={styles.download}><i><Glyph name="arrowDown" /></i><span><b>Download report</b><small>PDF or CSV · Nov 2026</small></span><Glyph name="down" /></span>
    </div>

    <p className={styles.summary}>
      Across your network, <b><Glyph name="store" />15 of 16 pharmacies</b> completed <b><Glyph name="clipboard" />2,224 services</b>, <em>18% more</em> than
      October. <b>Flu vaccination</b> led the programs, and <strong><Glyph name="clock" />83 past appointments</strong> are still open.
    </p>

    <span className={styles.filter}>Showing <b>November 2026<Glyph name="down" /></b> for <b>All provinces<Glyph name="down" /></b>, compared with <b>October 2026<Glyph name="down" /></b></span>

    <div className={styles.kpis}>
      {kpis.map((kpi) => <span key={kpi.label} className={styles.kpi}>
        <small>{kpi.label}</small>
        <span className={styles.kpiValue}><b>{kpi.value}</b><TrendChip trend={kpi.trend} /></span>
        <Spark values={kpi.values} />
        <small className={styles.kpiFoot}>{kpi.foot ?? " "}</small>
      </span>)}
      <span className={`${styles.kpi} ${styles.adoption}`}>
        <span className={styles.adoptionHead}><small>Module adoption</small><small>Last 30 days</small></span>
        {([["Clinical", 94], ["Online booking", 88], ["Pharmacy website", 88]] as const).map(([name, share]) => <span key={name} className={styles.adoptionRow}>
          <span>{name}</span><i><em style={{ width: `${share}%` }} /></i><b>{share}%</b>
        </span>)}
        <u>Assure, Magistral, Connect</u>
      </span>
    </div>
  </EnterpriseScreen>;
}

/* Programs: the overview's programs section, services each month by program and how many pharmacies deliver each. */
const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const series: { name: string; total: string; tone: string; values: number[] }[] = [
  { name: "Minor Ailments", total: "415", tone: "purple", values: [210, 220, 235, 240, 255, 270, 290, 330, 320, 380, 405, 415] },
  { name: "Vaccinations and injections", total: "1,540", tone: "orange", values: [440, 260, 130, 90, 80, 75, 85, 110, 160, 190, 1200, 1540] },
  { name: "Medication reviews", total: "131", tone: "green", values: [60, 65, 70, 80, 85, 90, 95, 100, 105, 110, 120, 131] },
  { name: "Point-of-care testing", total: "89", tone: "amber", values: [30, 32, 35, 40, 45, 50, 55, 60, 65, 70, 80, 89] },
  { name: "Prescriptions and other", total: "49", tone: "grey", values: [20, 22, 24, 25, 28, 30, 32, 35, 38, 40, 45, 49] },
];
const participation: [string, number, number][] = [
  ["Minor Ailments", 14, 16], ["Flu vaccination", 14, 16], ["COVID-19 vaccination", 14, 16], ["Other vaccinations", 11, 13], ["Medication reviews", 11, 12], ["Point-of-care testing", 12, 13],
];

export function EnterprisePrograms() {
  const y = (value: number) => 92 - (value / 2000) * 84;
  return <EnterpriseScreen active="Overview" className={styles.programs}
    label="The programs section of the ZeeNovo Enterprise overview: completed services each month by program, led by 1,540 vaccinations and injections in November, and how many member pharmacies deliver each program">
    <span className={styles.sectionHead}><b>Programs</b><small>Program reports<Glyph name="arrow" /></small></span>
    <span className={`${styles.card} ${styles.panel} ${styles.chartCard}`}>
      <span className={styles.panelHead}><b>Services by program</b><small>Completed services each month, by program.</small></span>
      <span className={styles.legend}>{series.map((line) => <span key={line.name}><i className={styles[line.tone]} />{line.name}<b>{line.total}</b></span>)}</span>
      <svg className={styles.chart} viewBox="0 0 300 108" aria-hidden="true" focusable="false">
        {[0, 500, 1000, 1500, 2000].map((tick) => <g key={tick}><line x1="22" x2="298" y1={y(tick)} y2={y(tick)} /><text x="0" y={y(tick) + 1.6}>{tick === 0 ? "0" : tick.toLocaleString("en-CA")}</text></g>)}
        {series.map((line) => <path key={line.name} className={styles[line.tone]} d={curve(line.values.map((value, index): [number, number] => [28 + index * 24.4, y(value)]))} />)}
        {months.map((month, index) => <text key={month} className={index === months.length - 1 ? styles.monthOn : undefined} x={28 + index * 24.4} y="106" textAnchor="middle">{month}</text>)}
      </svg>
    </span>
    <span className={`${styles.card} ${styles.panel}`}>
      <span className={styles.panelHead}><b>Program participation</b><small>Pharmacies offering each program, and how many delivered it this month.</small></span>
      <span className={styles.participation}>{participation.map(([name, delivered, offering]) => <span key={name}>
        <span className={styles.partTop}><span>{name}</span><span><b>{delivered}</b> of {offering} offering it</span></span>
        <span className={styles.partBar}><i><em style={{ width: `${(delivered / offering) * 100}%` }} /></i><small>{Math.round((delivered / offering) * 100)}%</small></span>
      </span>)}</span>
    </span>
  </EnterpriseScreen>;
}

/* Network: every member pharmacy from invitation to activation, with its stage. */
const stages = { Activated: "check", Onboarding: "dotted", Invited: "mail", Inactive: "pause" } as const;
const members: [string, string, string, keyof typeof stages, string, string][] = [
  ["Northfield Pharmacy", "owner@northfield.example", "Guelph, Ontario", "Activated", "Jan 12, 2026", "Jan 14, 2026"],
  ["Lakeview Pharmacy", "team@lakeview.example", "Kingston, Ontario", "Activated", "Feb 3, 2026", "Feb 5, 2026"],
  ["Harbour View Pharmacy", "rx@harbourview.example", "Victoria, British Columbia", "Onboarding", "Jul 10, 2026", "Jul 11, 2026"],
  ["Pharmacie du Plateau", "bonjour@plateau.example", "Montréal, Quebec", "Onboarding", "Sep 8, 2026", "Sep 11, 2026"],
  ["Prairie Care Pharmacy", "hello@prairiecare.example", "Calgary, Alberta", "Invited", "Nov 20, 2026", "–"],
  ["Riverbend Pharmacy", "care@riverbend.example", "Winnipeg, Manitoba", "Activated", "Mar 2, 2026", "Mar 4, 2026"],
  ["Maple Grove Pharmacy", "info@maplegrove.example", "Halifax, Nova Scotia", "Activated", "Apr 21, 2026", "Apr 23, 2026"],
  ["Summit Health Pharmacy", "rx@summithealth.example", "Edmonton, Alberta", "Onboarding", "Oct 6, 2026", "Oct 9, 2026"],
  ["Cedar Lane Pharmacy", "hello@cedarlane.example", "Oakville, Ontario", "Activated", "May 18, 2026", "May 19, 2026"],
  ["Westside Pharmacy", "store@westside.example", "Waterloo, Ontario", "Inactive", "Oct 13, 2025", "Oct 16, 2025"],
];

export function EnterpriseNetwork() {
  return <EnterpriseScreen active="Network" className={styles.network}
    label="The ZeeNovo Enterprise network page: 16 member pharmacies, filtered by stage from invited to activated, each with its location, stage and the dates it was invited and joined">
    <div className={styles.pageHead}>
      <span><b className={styles.title}>Network</b><small className={styles.lead}>Every pharmacy in your chain, from invitation to booking appointments.</small></span>
      <span className={styles.primary}><Glyph name="plus" />Invite pharmacy</span>
    </div>
    <div className={styles.tableCard}>
      <span className={styles.tabsRow}>
        <span className={styles.tabs}>
          {([["All", 16, null], ["Invited", 1, "mail"], ["Onboarding", 3, "dotted"], ["Activated", 11, "check"], ["Inactive", 1, "pause"]] as const).map(([name, count, glyph]) => <span key={name} className={name === "All" ? styles.tabOn : undefined}>{glyph && <Glyph name={glyph} />}{name}<i>{count}</i></span>)}
        </span>
        <span className={styles.search}><Glyph name="search" />Search</span>
      </span>
      <span className={`${styles.trow} ${styles.thead}`}><span>Pharmacy</span><span>Location</span><span>Stage</span><span>Invited</span><span>Joined</span><span /></span>
      {members.map(([name, email, place, stage, invited, joined]) => <span key={name} className={styles.trow}>
        <span><b>{name}</b><small>{email}</small></span>
        <span>{place}</span>
        <span><i className={`${styles.stage} ${styles[`stage${stage}`]}`}><Glyph name={stages[stage]} />{stage}</i></span>
        <span>{invited}</span>
        <span>{joined}</span>
        <span className={styles.rowMore}><Glyph name="more" /></span>
      </span>)}
    </div>
  </EnterpriseScreen>;
}

/* Communication: the message list beside the open message. */
const messages: [string, string, string, string][] = [
  ["Holiday hours: please confirm by December 15", "Regular", "Dec 10", "Please confirm your opening hours for December 24 to January 2."],
  ["Formulary update: amoxicillin oral suspension", "Formulary update", "Nov 13", "Supply of amoxicillin oral suspension 250 mg/5 mL remains limited."],
  ["Quarterly report: July to September", "Regular", "Oct 2", "The network's third-quarter results are ready to download."],
  ["2026–27 respiratory season: flu and COVID-19", "General update", "Sep 14", "Publicly funded flu and COVID-19 vaccines are expected to arrive in October."],
  ["Shingles vaccine: new eligibility from January", "General update", "Aug 28", "Adults 65 to 70 become eligible for the publicly funded shingles vaccine."],
  ["Minor ailments: updated conditions list", "General update", "Jul 17", "Three new conditions can now be assessed under the program."],
  ["2027 clinical services campaign", "General update", "Draft", "Plan for next year: travel health in spring and a MedsCheck push in March."],
];

export function EnterpriseCommunication() {
  return <EnterpriseScreen active="Communication" className={styles.communication}
    label="ZeeNovo Enterprise communication: the group's messages to member pharmacies, with the holiday hours request open, sent to all 16 pharmacies and read by 14">
    <div className={styles.mailbox}>
      <span className={styles.list}>
        <span className={styles.listHead}><b>Communication</b><span className={styles.primary}><Glyph name="plus" />New message</span></span>
        <span className={styles.search}><Glyph name="search" />Search messages</span>
        <span className={styles.segments}><b>All</b><span>Drafts<i>1</i></span><span>Scheduled<i>1</i></span><span>Sent<i>5</i></span></span>
        {messages.map(([title, kind, when, text], index) => <span key={title} className={`${styles.item} ${index === 0 ? styles.itemOn : ""}`}>
          <span className={styles.itemTop}><b>{title}</b><small>{when}</small></span>
          <small>{kind}</small>
          <span>{text}</span>
        </span>)}
      </span>
      <span className={styles.reader}>
        <span className={styles.readerBar}><span><Glyph name="pen" /><Glyph name="trash" /></span><small>1 of 7<Glyph name="left" /><Glyph name="right" /></small></span>
        <span className={styles.readerHead}>
          <span className={styles.itemTop}><b>Holiday hours: please confirm by December 15</b><small>Dec 10, 2026, 9:42 a.m.</small></span>
          <span className={styles.readerMeta}>Regular<i className={styles.sent}><Glyph name="send" />Sent</i></span>
          <small className={styles.readerNote}><Glyph name="building" />Sent to all 16 pharmacies · Read by 14</small>
        </span>
        <span className={styles.messageCard}>
          <span className={styles.messageLabel}><i><Glyph name="message" /></i>Message</span>
          <span>Please confirm your opening hours for December 24 to January 2 by December 15, so the chain site and ZeeNovo Central show the right times.</span>
          <u>Reply in your pharmacy inbox</u>
        </span>
      </span>
    </div>
  </EnterpriseScreen>;
}

export const enterpriseScreens = {
  enterpriseOverview: EnterpriseOverview,
  enterprisePrograms: EnterprisePrograms,
  enterpriseNetwork: EnterpriseNetwork,
  enterpriseCommunication: EnterpriseCommunication,
} as const;
export type EnterpriseScreenKey = keyof typeof enterpriseScreens;
