import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { SceneKey } from "./sceneKeys";
import { Avatar, Badge, Bars, Button, Checkbox, Combobox, DatePicker, Field, Flag, Glyph, Head, Input, Radios, Rows, Segment, Select, Stat, Suggestion, Switch, styles } from "./SceneUi";

const followup = [
  { q: "How are your symptoms now?", options: ["Resolved", "Improved", "No change"], a: "Improved" },
  { q: "Did you use the treatment as advised?", options: ["Every day", "Some days", "Not yet"], a: "Every day" },
];

const portalScenes = {
  patientLogins: <div className={styles.panel}>
    <Field label="Email"><Input lead="mail" value="priya.shah@email.com" /></Field>
    <Field label="Password"><Input lead="lock" value="••••••••••••" /></Field>
    <Field label="One-time code">
      <span className={styles.otp}>
        <span className={styles.otpGroup}><i>4</i><i>8</i><i>2</i></span>
        <span className={styles.otpDot} />
        <span className={styles.otpGroup}><i>9</i><i>1</i><i className={styles.otpActive}><b /></i></span>
      </span>
    </Field>
    <Button>Verify and sign in</Button>
  </div>,

  manageAppointments: <div className={styles.panel}>
    <p className={styles.panelHead}>Reschedule · Flu vaccine<small>Was Fri, Dec 4</small></p>
    <DatePicker month="December 2026" startWeekday={2} length={31} firstOpen={4} booked={4} picked={9} closed={[25]}
      dayLabel="Wed, Dec 9" times={["9:30 am", "10:15 am", "11:45 am", "2:30 pm", "4:00 pm"]} time="10:15 am" />
  </div>,

  portalRx: <div className={styles.panel}>
    <Head title="New prescription" note="Northfield Pharmacy" />
    <Field label="Prescription image"><span className={styles.upload}><Glyph name="upload" />prescription.jpg<small>820 KB</small></span></Field>
    <Field label="Mode of receiving"><span className={styles.choice}><span>Delivery</span><span className={styles.choiceOn}>Pick up</span></span></Field>
    <Field label="Pick-up date"><Input lead="calendar" value="Wed, Dec 9, 2026" calendar={{ month: "December 2026", startWeekday: 2, length: 31, day: 9 }} /></Field>
  </div>,

  portalReminders: <div className={styles.panel}>
    <p className={styles.panelHead}>Follow-up · Cold sores<small>2 of 3 answered</small></p>
    {followup.map((question) => <div key={question.q} className={styles.radioGroup}>
      <span className={styles.label}>{question.q}</span>
      <span className={styles.radioRow}>{question.options.map((option) => <span key={option} className={`${styles.radio} ${option === question.a ? styles.radioOn : ""}`}><i />{option}</span>)}</span>
    </div>)}
  </div>,

  portalDoseReplies: <div className={styles.panel}>
    <p className={styles.panelHead}>Shingrix · Dose 2 of 2<small>Due from Mon, Feb 15</small></p>
    <DatePicker month="February 2027" startWeekday={1} length={28} firstOpen={15} picked={15}
      dayLabel="Mon, Feb 15" times={["9:30 am", "11:00 am", "1:45 pm", "3:30 pm"]} time="11:00 am" />
    <Button>Book dose 2 · Mon, Feb 15, 11:00 am</Button>
  </div>,

  // The patient's own profile in the portal: their details, and the family physician the pharmacy has on file.
  patientProfile: <div className={`${styles.panel} ${styles.profile}`}>
    <span className={styles.profileHead}>
      <span className={styles.profileName}><b>Priya Shah</b><small>My profile</small></span>
      <span className={styles.profileEdit}>Edit</span>
    </span>
    <span className={styles.profileGrid}>
      <span><small>Date of birth</small><b>Mar 14, 1986</b></span>
      <span><small>Health card</small><b>•••• ••• 482</b></span>
      <span><small>Phone</small><b>(519) 555-0142</b></span>
      <span><small>Email</small><b>priya.shah@email.com</b></span>
    </span>
    <span className={styles.doctor}>
      <span className={styles.doctorLabel}>Family physician</span>
      <span className={styles.doctorRow}>
        <span className={styles.doctorText}><b>Dr. Daniel Reyes</b><small>Elm Street Family Health</small></span>
      </span>
      <span className={styles.doctorContact}>
        <span><small>Phone</small><b>(519) 555-0186</b></span>
        <span><small>Fax</small><b>(519) 555-0193</b></span>
      </span>
    </span>
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

const minorScenes = {
  medicineSig: <div className={styles.panel}>
    <p className={styles.panelHead}>Allergic rhinitis<small>Your saved directions</small></p>
    <Field label="Medicine and directions"><Select open value="Cetirizine 10 mg · 1 tablet once daily" options={["Cetirizine 10 mg · 1 tablet once daily", "Loratadine 10 mg · 1 tablet once daily", "Fluticasone spray · 2 sprays per nostril daily"]} /></Field>
    <span className={styles.buttonRow}><Button outline>Change</Button><Button>Confirm directions</Button></span>
  </div>,

  customDrug: <div className={styles.panel}>
    <Field label="Medicine"><Combobox value="Bilastine 20 mg tablet" query="anti" options={["Bilastine 20 mg tablet", "Desloratadine 5 mg tablet", "Fexofenadine 180 mg tablet"]} custom={["Bilastine 20 mg tablet", "Desloratadine 5 mg tablet"]} /></Field>
    <Field label="Directions"><Input value="1 tablet once daily, 1 hour before food" /></Field>
  </div>,

  selfCare: <div className={styles.panel}>
    <p className={styles.panelHead}>Common cold and fever<small>Suggested self-care</small></p>
    <Suggestion label="Rest and drink plenty of fluids" />
    <Suggestion label="Gargle warm salt water for a sore throat" />
    <Suggestion label="Use a humidifier or steam to ease congestion" />
    <Suggestion label="Check your temperature morning and evening" />
  </div>,

  healthFlags: <div className={styles.panel}>
    <p className={styles.panelHead}>Health flags<small>Shown on the record</small></p>
    <Flag flag="pregnant" label="Pregnant" />
    <Flag flag="breastfeeding" label="Breastfeeding" />
    <Flag flag="allergic" label="Allergic to medicine" />
    <Flag flag="immunocompromised" label="Immunocompromised" />
  </div>,

  autoFollowup: <div className={styles.panel}>
    <Field label="First follow-up"><Select value="3 days after the visit" pick={["1 day after the visit", "3 days after the visit", "1 week after the visit"]} /></Field>
    <Field label="Attempts if the patient doesn't answer">
      <span className={styles.segment}><i>1</i><i>2</i><i className={styles.segmentOn}>3</i></span>
    </Field>
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

const portalLabels = {
  medicineSig: "Choosing saved directions for allergic rhinitis",
  customDrug: "Searching for a medicine, with two of the pharmacy's own custom medicines in the list, then entering directions",
  selfCare: "Self-care suggested for a common cold and fever",
  healthFlags: "Health flags shown on a patient's record: pregnant, breastfeeding, a penicillin allergy and immunocompromised",
  autoFollowup: "Automatic follow-up three days after the visit, with up to three attempts",
  patientLogins: "Secure sign-in with email, password and a one-time code",
  manageAppointments: "Rescheduling a flu vaccine to Wednesday, December 9 at 10:15 am on a calendar",
  portalRx: "Requesting a new prescription: image uploaded, pick-up chosen and a date set",
  portalReminders: "Answering two follow-up questions by choosing one answer each",
  portalDoseReplies: "Booking the second vaccine dose for Monday, February 15 at 11:00 am on a calendar",
  patientProfile: "The patient's own profile in the portal, with their details and their family physician, Dr. Daniel Reyes of Elm Street Family Health",
} satisfies Partial<Record<SceneKey, string>>;

// Vaccinations ("Public immunization at clinic speed")
const vaccinationScenes = {
  // The visit on one screen: who it is for, screening and consent done, route and site, and the button that closes it.
  // The panel runs off the card's bottom edge, so its bottom corners are square.
  quickVaccineFlow: <div className={`${styles.panel} ${styles.bleed}`}>
    <span className={styles.qcPatient}>
      <Avatar initials="PS" />
      <span><b>Priya Shah</b><small>Flu vaccine · Today, 10:30 am</small></span>
      <Badge tone="info">Publicly funded</Badge>
    </span>
    <span className={styles.qcChecks}>
      <span><i><Glyph name="check" /></i><b>Screening</b><small>All clear</small></span>
      <span><i><Glyph name="check" /></i><b>Consent</b><small>Signed today</small></span>
    </span>
    <span className={styles.pair}>
      <Field label="Route"><Input muted value="Intramuscular" /></Field>
      <Field label="Site"><Select value="Left deltoid" /></Field>
    </span>
    <Button><Glyph name="check" />Complete appointment</Button>
  </div>,

  vaccineAutofill: <div className={styles.panel}>
    <Head title="Saved preferences" note="2026–27 season" />
    <Field label="Vaccine"><Select value="Fluzone High-Dose Quadrivalent" /></Field>
    <span className={styles.pair}>
      <Field label="Lot"><Input value="UJ482AA" /></Field>
      <Field label="Expiry"><Input value="Jun 30, 2027" /></Field>
    </span>
    <Switch on label="Fill in on every visit" />
  </div>,

  vaccineEditVisit: <div className={styles.panel}>
    <Head title="This visit only" note="Priya Shah" />
    <Field label="Site"><Select open value="Right deltoid" options={["Left deltoid", "Right deltoid", "Left thigh"]} /></Field>
    <span className={styles.muted2}>Your saved preference stays Left deltoid.</span>
  </div>,

  // The medicine details step of an injection visit, as in the product: a pale blue title band, then the fields.
  injections: <div className={`${styles.panel} ${styles.medCard}`}>
    <p className={styles.medBand}>Medicine details</p>
    <span className={styles.pair}>
      <Field label="Medicine name*"><Input value="Prolia" /></Field>
      <Field label="Strength*"><Input value="60 mg" /></Field>
    </span>
    <span className={styles.pair}>
      <Field label="DIN*"><Input value="02343541" /></Field>
      <Field label="Lot*"><Input value="1162843" /></Field>
    </span>
    <span className={styles.pair}>
      <Field label="Expiry date*"><Input lead="calendar" value="01/25/2027" calendar={{ month: "January 2027", startWeekday: 5, length: 31, day: 25 }} /></Field>
      <Field label="Site of administration*"><Select value="Right arm" pick={["Left arm", "Right arm", "Left thigh"]} up /></Field>
    </span>
  </div>,

  groupBooking: <div className={styles.panel}>
    <Head title="Group booking · Flu vaccine" note="3 people" />
    <Rows rows={[
      { title: "Maria Lopez", detail: "Sat, Dec 12 · 10:30 am", lead: <Avatar initials="ML" /> },
      { title: "Daniel Lopez", detail: "Sat, Dec 12 · 10:40 am", lead: <Avatar initials="DL" /> },
      { title: "Sofia Lopez", detail: "Sat, Dec 12 · 10:50 am", lead: <Avatar initials="SL" /> },
    ]} />
    <span className={styles.buttonRow}><Button outline><Glyph name="plus" />Add person</Button></span>
  </div>,

  walkIn: <div className={styles.panel}>
    <Head title="Ahmed Khan" note="2:10 pm" />
    <Field label="When"><Segment options={["Walk-in", "Book for later"]} value="Walk-in" /></Field>
    <Field label="Service"><Select value="Flu vaccine" pick={["Flu vaccine", "COVID-19 vaccine", "Shingrix"]} up /></Field>
    <span className={styles.muted2}>Added to today's calendar, beside online bookings.</span>
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

// Dose reminders ("More completed dose series")
const reminderScenes = {
  // The patient's inbox with the dose reminder at the top, unread, among their other mail. It runs off the card's
  // bottom edge.
  doseReminders: <div className={styles.rmailStage}>
    <div className={styles.mbox}>
      <span className={styles.mboxTop}><b>Inbox</b><small>1 unread</small></span>
      <span className={styles.mboxSearch}><Glyph name="search" />Search mail</span>
      {[
        { from: "Northfield Pharmacy", initials: "NP", subject: "Time for your next dose", preview: "Hi Priya Shah, your Shingrix dose 2 of 2 is due. Book appointment", time: "9:02 am", unread: true },
        { from: "Maria Lopez", initials: "ML", subject: "Dinner on Friday?", preview: "We're thinking 7 at our place. Let me know if that works", time: "Yesterday" },
        { from: "Daniel Wong", initials: "DW", subject: "Photos from the weekend", preview: "Here are the ones from the trail. The last one is my favourite", time: "Jan 30" },
        { from: "Northfield Pharmacy", initials: "NP", subject: "Appointment confirmed", preview: "Shingrix dose 1 of 2, Tue, Dec 15 at 10:30 am", time: "Dec 15" },
      ].map((mail) => <span key={mail.subject} className={`${styles.mboxRow} ${mail.unread ? styles.mboxUnread : ""}`}>
        <span className={styles.mboxAvatar}>{mail.initials}</span>
        <span className={styles.mboxText}>
          <span className={styles.mboxLine}><b>{mail.from}</b><small>{mail.time}</small></span>
          <span className={styles.mboxSubject}>{mail.subject}</span>
          <span className={styles.mboxPreview}>{mail.preview}</span>
        </span>
      </span>)}
    </div>
  </div>,

  reminderBookingLink: <div className={`${styles.panel} ${styles.narrow}`}>
    <span className={styles.service}><span className={styles.tile}><Glyph name="calendar" /></span><span><b>Shingrix · Dose 2</b><small>15 min · Northfield Pharmacy, 48 Elm Street</small></span></span>
    <DatePicker month="February 2027" startWeekday={1} length={28} firstOpen={15} picked={15}
      dayLabel="Mon, Feb 15" times={["9:30 am", "11:00 am", "1:45 pm", "3:30 pm"]} time="11:00 am" />
    <span className={styles.buttonRow}><Button>Confirm booking</Button></span>
  </div>,

  doseElsewhere: <div className={styles.panel}>
    <span className={styles.bigHead}><b>Shingrix · Dose 2 of 2</b><small>Due from Monday, February 15</small></span>
    <Radios label="1. Have you already had this dose?" options={["Not yet", "Yes, elsewhere"]} value="Yes, elsewhere" />
    <Field label="2. Where and when did you get it?">
      <span className={styles.pair}><Input value="Elm Street Clinic" /><Input lead="calendar" value="Feb 10, 2027" calendar={{ month: "February 2027", startWeekday: 1, length: 28, day: 10, end: true }} /></span>
    </Field>
    <span className={styles.submitRow}><span><Glyph name="check" />No more reminders for this dose</span><Button>Send</Button></span>
  </div>,

  reminderHistory: <div className={styles.panel}>
    <Head title="Reminder history · Priya Shah" note="Shingrix series" />
    <Rows rows={[
      { title: "Dose 2 due", detail: "Sent Feb 1 · opened Feb 1", lead: <span className={styles.tile}><Glyph name="mail" /></span>, status: "Booked", tone: "ok" },
      { title: "Dose 2, second notice", detail: "Not sent: dose booked", lead: <span className={styles.tile}><Glyph name="mail" /></span>, status: "Skipped", tone: "neutral" },
      { title: "Dose 1 confirmation", detail: "Sent Dec 15", lead: <span className={styles.tile}><Glyph name="mail" /></span>, status: "Delivered", tone: "info" },
    ]} />
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

// Point-of-care testing ("Testing that stays with the visit")
const testingScenes = {
  poct: <div className={styles.panel}>
    <Head title="Blood glucose" note="Priya Shah" />
    <span className={styles.pair}>
      <Field label="Result"><Input value="6.8 mmol/L" /></Field>
      <Field label="Fasting"><Segment options={["Yes", "No"]} value="Yes" /></Field>
    </span>
    <Field label="Device"><Select value="Accu-Chek Guide · SN 4471" pick={["Accu-Chek Guide · SN 4471", "Contour Next One · SN 2208"]} up /></Field>
    <span className={styles.buttonRow}><Button outline><Glyph name="printer" />Fax physician report</Button><Button>Save result</Button></span>
  </div>,

  poctDevices: <div className={styles.panel}>
    <Head title="Devices" note="3 registered" />
    <Rows rows={[
      { title: "Accu-Chek Guide", detail: "Blood glucose", status: "Active", tone: "ok" },
      { title: "Omron HEM-7156", detail: "Blood pressure", status: "Active", tone: "ok" },
      { title: "HemoCue Hb 201+", detail: "Haemoglobin", status: "Check due", tone: "warn" },
    ]} />
  </div>,

  poctWorkflows: <div className={styles.panel}>
    <Field label="Workflow"><Segment options={["Standard", "Diabetes-enhanced"]} value="Diabetes-enhanced" /></Field>
    <Checkbox checked label="Most recent HbA1c on file" />
    <Checkbox checked label="Foot check recorded" />
    <Checkbox label="Last eye exam date" />
  </div>,

  // The physician report as a one-page document, and the fax that took it to the family physician.
  poctPhysicianReport: <div className={`${styles.panel} ${styles.report}`}>
    <span className={styles.paper}>
      <span className={styles.paperHead}><Image src="/assets/zeenovo-navbar-logo.svg" alt="" width={143} height={45} /><small>Point-of-care test report</small></span>
      <b className={styles.paperTitle}>Physician report</b>
      <span className={styles.paperRows}>
        <span><small>Patient</small>Priya Shah</span>
        <span><small>Test</small>Fasting glucose</span>
        <span><small>Result</small><b>6.8 mmol/L</b></span>
        <span><small>Tested</small>Feb 10, 9:40 am</span>
      </span>
      <span className={styles.paperLines}><i /><i /><i /></span>
    </span>
    <span className={styles.faxed}><span className={styles.faxedIcon}><Glyph name="send" /></span><span><b>Faxed to Dr. Daniel Reyes</b><small>(519) 555-0193 · 9:52 am</small></span><Badge tone="ok">Delivered</Badge></span>
  </div>,

  // The email the patient receives: a short note and the report attached.
  // The email open in the patient's mail app: the toolbar, subject, sender, the short note with the report attached, and
  // Reply and Forward under it.
  poctPatientReport: <div className={`${styles.panel} ${styles.mailView}`}>
    <span className={styles.mailBar}>
      <span><Glyph name="left" /><Glyph name="archive" /><Glyph name="trash" /></span>
      <small>3 of 128<Glyph name="left" /><Glyph name="right" /></small>
    </span>
    <span className={styles.mailSubject}><b>Your test result is ready</b><i>Inbox</i></span>
    <span className={styles.mailSender}>
      <span className={styles.mailAvatar}>NP</span>
      <span><b>Northfield Pharmacy</b><small>to me</small></span>
      <small>Feb 10, 9:52 am</small>
    </span>
    <span className={styles.mailText}>
      <span>Hi Priya,</span>
      <span>Your blood glucose test from today’s visit is attached. Call us at (519) 555-0142 with any questions.</span>
    </span>
    <span className={styles.resultMailFile}><span className={styles.pdf}>PDF</span><span><b>blood-glucose-report.pdf</b><small>84 KB</small></span></span>
    <span className={styles.mailActions}><span><Glyph name="reply" />Reply</span><span><Glyph name="forward" />Forward</span></span>
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

// Appointments ("Start with the patients you already have")
const appointmentScenes = {
  csvImport: <div className={styles.panel}>
    <span className={styles.split}>
      <span className={`${styles.splitCol} ${styles.uploadCol}`}>
        <span className={styles.colHead}><Glyph name="upload" />Upload CSV<small>1 file</small></span>
        <span className={styles.uploaded}>
          <span className={styles.uploadedMark}><Glyph name="check" /></span>
          <b>patients-export.csv</b>
          <span>Uploaded successfully</span>
          <small>2,418 rows · 312 KB</small>
        </span>
      </span>
      <span className={styles.splitCol}>
        <span className={styles.colHead}><Glyph name="check" />Matched to ZeeNovo<small>3 of 3</small></span>
        <Rows rows={[
          { title: "First name", detail: "from first_name", status: "Matched", tone: "ok" },
          { title: "Date of birth", detail: "from dob", status: "Matched", tone: "ok" },
          { title: "Health card number", detail: "from hcn", status: "Matched", tone: "ok" },
        ]} />
      </span>
    </span>
    <Button>Import 2,418 patients</Button>
  </div>,

  familyDoctor: <div className={styles.panel}>
    <span className={styles.fpHead}><b>Family physician</b><span>Patient doesn&apos;t have a family physician</span></span>
    <span className={styles.fpSearch}><Select value="Name" pick={["Name", "Registration No", "Phone"]} /><Input lead="search" value="Daniel Reyes" /></span>
    <span className={styles.fpGrid}>
      <Field label="First name*"><span className={`${styles.input} ${styles.filled}`}>Daniel</span></Field>
      <Field label="Last name*"><span className={`${styles.input} ${styles.filled}`}>Reyes</span></Field>
      <Field label="Registration No*"><span className={`${styles.input} ${styles.filled}`}>84512</span></Field>
      <Field label="City"><span className={`${styles.input} ${styles.filled}`}>London</span></Field>
      <Field label="Phone*"><span className={`${styles.input} ${styles.filled}`}><i className={styles.dial}>+1</i>(519) 555-0186</span></Field>
      <Field label="Fax*"><span className={`${styles.input} ${styles.filled}`}><i className={styles.dial}>+1</i>(519) 555-0193</span></Field>
    </span>
    <span className={styles.buttonRow}><Button>Save &amp; Next<Glyph name="right" /></Button></span>
  </div>,

  preVisitQuestionnaire: <div className={styles.panel}>
    <Head title="Before your visit" note="2 of 5" />
    <Radios label="Are you allergic to any medicines?" options={["Yes", "No"]} value="Yes" />
    <Field label="Which ones?"><Input value="Penicillin" /></Field>
    <Radios label="Are you pregnant or breastfeeding?" options={["Yes", "No"]} value="No" />
  </div>,

  readyForPharmacist: <div className={styles.panel}>
    <Head title="Intake · Ahmed Khan" note="Flu vaccine" />
    <Checkbox checked label="Profile and health card" />
    <Checkbox checked label="Screening answers" />
    <Checkbox checked label="Consent signed" />
    <span className={styles.buttonRow}><Badge tone="ok">Ready for the pharmacist</Badge></span>
  </div>,

  voiceBooking: <div className={styles.panel}>
    <span className={styles.quote}>“Book a flu shot for Saturday morning.”</span>
    <Rows rows={[
      { title: "Flu vaccine", detail: "Service matched", lead: <span className={styles.tile}><Glyph name="mic" /></span> },
      { title: "Sat, Dec 12 · 10:30 am", detail: "First open time", status: "Booked", tone: "ok" },
    ]} />
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

// Assure analytics ("What the dashboard shows you")
const analyticsScenes = {
  // Assure Analytics' own charts, as on the Incident Reporting page: incidents by month, discovery, and the
  // follow-up and safety scores.
  trendDashboards: <div className={styles.panel}>
    <span className={styles.chartTop}><b>No. of incidents</b><span className={styles.chartTabs}><i className={styles.chartTabOn}>Monthly</i><i>Time of Day</i><i>Day of Week</i></span></span>
    <span className={styles.trendPlot}>
      <span className={styles.trendY}><i>4</i><i>3</i><i>2</i><i>1</i><i>0</i></span>
      <span className={styles.trendArea}>
        <svg viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {[0, 40, 80, 120, 160].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#ececf1" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
          <path className={styles.trendFill} d="M0 28 L200 80 L400 36 L400 160 L0 160 Z" fill="#3f51d8" fillOpacity=".1" stroke="none" />
        </svg>
        <svg className={styles.trendLine} viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 28 L200 80 L400 36" fill="none" stroke="#3f51d8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <i className={styles.trendDot} style={{ left: "0%", top: "17.5%" }} />
        <i className={styles.trendDot} style={{ left: "50%", top: "50%" }} />
        <i className={styles.trendDot} style={{ left: "100%", top: "22.5%" }} />
      </span>
      <span className={styles.trendX}><i>Jul ’26</i><i>Aug ’26</i><i>Sep ’26</i></span>
    </span>
  </div>,

  contributingFactors: <div className={styles.panel}>
    <Head title="Contributing factors" note="This quarter" />
    <Bars rows={[["Workload", 9], ["Look-alikes", 7], ["Interruptions", 6], ["Labelling", 4]]} />
  </div>,

  discovery: <div className={styles.panel}>
    <b className={styles.chartTitle}>Incident Discovery</b>
    <span className={styles.discoveryPlot}>
      {([["Patient", 100, "#6366f1"], ["Pharmacist", 100, "#b9e8e6"], ["Nurse", 88, "#a99bf5"]] as const).map(([label, width, color]) =>
        <span key={label} className={styles.discoveryRow}><small>{label}</small><span><i style={{ width: `${width}%`, background: color }} /></span></span>)}
      <span className={styles.discoveryAxis}><i>0</i><i>0.25</i><i>0.5</i><i>0.75</i><i>1</i></span>
    </span>
  </div>,

  patientDemographics: <div className={styles.panel}>
    <Head title="Patients involved" note="By age" />
    <Bars rows={[["Under 18", 4], ["18 to 44", 11], ["45 to 64", 15], ["65 and over", 20]]} />
  </div>,

  complianceDashboard: <div className={`${styles.panel} ${styles.ringPanel}`}>
    <span className={styles.ringMetric}><small>Follow-up Success Rate</small><span className={styles.ring} style={{ "--fill": "#3b309d", "--track": "#d9d6fb", "--deg": "270deg" } as CSSProperties}><b>75%</b></span></span>
    <span className={styles.ringMetric}><small>Pharmacy Safety Score</small><span className={styles.ring} style={{ "--fill": "#f6c592", "--track": "#fde8d3", "--deg": "166deg" } as CSSProperties}><b>46/100</b></span></span>
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

// Incident reporting case management ("From the report to the fix")
const incidentScenes = {
  // Laid out like Assure's report screens: the risk score, the gaps the 5 Whys found, and the action plan they require.
  rca: <div className={styles.panel}>
    <Head title="INC-0214" note="Wrong strength dispensed" />
    <span className={styles.rcaGrid}>
      <span className={styles.rcaCol}>
        <span className={styles.riskCard}>
          <span className={styles.riskTop}><span className={styles.riskIcon}><Glyph name="alert" /></span><b>Risk score</b></span>
          <span className={styles.riskBottom}><Badge tone="ok">Low risk</Badge><span className={styles.score}>Score: 6</span></span>
        </span>
        <span className={styles.actionRow}>
          <span><b>Action plan</b><small>Required: gaps found</small></span>
          <Button><Glyph name="plus" />Create action</Button>
        </span>
      </span>
      <span className={styles.rcaCol}>
        <span className={styles.colHead}>Gaps identified<small>From the 5 Whys</small></span>
        <span className={styles.gap}><b>Both strengths shelved side by side</b><Badge tone="danger">Critical</Badge><small>Storage and selection</small></span>
        <span className={styles.gap}><b>No alert label on look-alike stock</b><Badge tone="danger">Critical</Badge><small>Labelling</small></span>
      </span>
    </span>
  </div>,

  caseManagement: <div className={styles.panel}>
    <Rows rows={[
      { title: "INC-0214 · Wrong strength", detail: "Assigned to Priya Shah", status: "In review", tone: "info" },
      { title: "INC-0209 · Missed allergy", detail: "Assigned to Daniel Wong", status: "Open", tone: "warn" },
      { title: "INC-0198 · Label error", detail: "Closed Nov 20", status: "Closed", tone: "ok" },
    ]} />
  </div>,

  actionPlans: <div className={styles.panel}>
    <Head title="Action plan · INC-0214" note="2 of 3 done" />
    <Checkbox checked label="Separate the two strengths on the shelf" />
    <Checkbox checked label="Add a shelf alert label" />
    <Checkbox label="Review at the December CQI meeting" />
  </div>,

  deidentify: <div className={styles.panel}>
    <Switch on label="Protect patient and staff details" />
    <Rows rows={[
      { title: "Patient", detail: "Hidden in shared reports", lead: <span className={styles.tile}><Glyph name="eyeOff" /></span> },
      { title: "Staff involved", detail: "Hidden in shared reports", lead: <span className={styles.tile}><Glyph name="eyeOff" /></span> },
    ]} />
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

// Multi-location groups privacy ("The same privacy rules on every screen")
// The enterprise dashboard's own pieces: the province map, the member pharmacy table, bar breakdowns and the hidden
// figure markers. A figure below the privacy threshold shows the dashed "Insufficient data" pill, never a zero.
const Hidden = () => <span className={styles.entHidden}><Glyph name="eyeOff" />Insufficient data</span>;
const EntBars = ({ rows }: { rows: [string, string | null, number][] }) => <span className={styles.entBars}>
  {rows.map(([name, value, share]) => <span key={name} className={styles.entBar}>
    <span>{name}</span>
    {value === null
      ? <Hidden />
      : <><i className={styles.entTrack}><b style={{ width: `${share}%` }} /></i><strong>{value}</strong></>}
  </span>)}
</span>;

const privacyScenes = {
  minimumCohort: <div className={`${styles.panel} ${styles.ent}`}>
    <span className={styles.entHead}><b>Services by province</b><small>Completed services this month, by province.</small></span>
    <span className={styles.entMap}>
      <span className={styles.entMapArt}>
        <Image src="/assets/enterprise-services-map.svg" alt="" width={480} height={414} unoptimized />
        <span className={styles.entLegend}><span>Fewer</span><i /><i /><i /><i /><span>More</span><i className={styles.entLegendHidden} /><span>Insufficient data</span></span>
      </span>
      <span className={styles.entProvinces}>
        {([["Ontario", "1,048", 100], ["Alberta", "480", 46], ["British Columbia", "306", 29], ["Nova Scotia", "175", 17], ["Saskatchewan", null, 0]] as const).map(([name, value, share]) => <span key={name} className={styles.entProvince}>
          <span className={styles.entProvinceTop}><span>{name}</span>{value === null ? <Hidden /> : <strong>{value}</strong>}</span>
          {value !== null && <i className={styles.entTrack}><b style={{ width: `${share}%` }} /></i>}
        </span>)}
      </span>
    </span>
  </div>,

  suppression: <div className={`${styles.panel} ${styles.ent}`}>
    <span className={styles.entHead}><b>Member pharmacies <small>18</small></b><small>Some figures are hidden so they can&apos;t be worked out from the network totals.</small></span>
    <span className={styles.entTable}>
      <span className={styles.entThead}><span>Pharmacy</span><span>Services completed</span><span>Unique patients</span></span>
      {([["Hamilton Mountain Drugs", "23", "18"], ["Prairie Care", "0", "0"], ["Dartmouth Pharmacy", null, null], ["Riverside Drugs", null, null]] as const).map(([name, services, patients]) => <span key={name} className={styles.entTrow}>
        <b>{name}</b>
        <span>{services ?? <Hidden />}</span>
        <span>{patients ?? <Hidden />}</span>
      </span>)}
    </span>
  </div>,

  privacyFilters: <div className={`${styles.panel} ${styles.ent}`}>
    <span className={styles.entHead}><b>Booking origin</b><small>Where this month&apos;s bookings came from.</small></span>
    <EntBars rows={[["Pharmacy website", "1,120", 100], ["Booked by staff", "702", 63], ["Chain site", "640", 57], ["ZeeNovo directory", null, 0]]} />
  </div>,

  privacyBroaderCuts: <div className={`${styles.panel} ${styles.ent}`}>
    <span className={styles.entHead}><b>Assessments by condition</b><small>Smaller conditions are grouped together.</small></span>
    <EntBars rows={[["Urinary tract infection", "182", 100], ["Dermatitis", "121", 66], ["Acne", "96", 53], ["Allergic rhinitis", "78", 43], ["Shingles", null, 0]]} />
  </div>,

  noPatientData: <div className={styles.panel}>
    <Head title="Never shown" />
    <Rows rows={[
      { title: "Names and contact details", status: "Not shown", tone: "neutral" },
      { title: "Health card numbers", status: "Not shown", tone: "neutral" },
      { title: "Medications and answers", status: "Not shown", tone: "neutral" },
    ]} />
  </div>,

  privacySameRules: <div className={`${styles.panel} ${styles.ent}`}>
    <span className={styles.entHead}><b>Reading hidden figures</b><small>Figures that can&apos;t be shown are marked, never shown as zero.</small></span>
    <span className={styles.entKey}>
      <span><Hidden /></span><span>Too few to show without risk to privacy.</span>
      <span><u>Not recorded</u></span><span>ZeeNovo doesn&apos;t record this figure yet.</span>
      <span>–</span><span>Nothing to measure this month.</span>
    </span>
  </div>,

  privacyContext: <div className={`${styles.panel} ${styles.ent}`}>
    <span className={styles.entHead}><b>Appointment completion</b><small>Completed out of booked, per pharmacy.</small></span>
    <span className={styles.entRates}>
      {([["Lakeshore Apothecary", "88.9%", "72 of 81", 89], ["Whyte Ave Pharmacy", "88.9%", "64 of 72", 89], ["Glebe Apothecary", "92.1%", "58 of 63", 92], ["Commercial Drive Rx", "87.2%", "41 of 47", 87]] as const).map(([name, rate, count, share]) => <span key={name} className={styles.entRate}>
        <b>{name}</b>
        <i className={styles.entTrack}><b style={{ width: `${share}%` }} /></i>
        <span><strong>{rate}</strong><small>{count}</small></span>
      </span>)}
    </span>
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;

// Pharmacy owners ("The numbers and controls owners ask for")
const ownerScenes = {
  performanceView: <div className={styles.panel}>
    <Stat label="Estimated revenue · November" value="$18,420" note="+12% on October" />
    <Bars unit="$" rows={[["Minor ailments", 9180], ["Vaccinations", 6240], ["Med reviews", 3000]]} />
  </div>,

  billingPins: <div className={styles.panel}>
    <Field label="Service"><Input muted value="Minor ailment · Uncomplicated UTI" /></Field>
    <span className={styles.pair}>
      <Field label="Province"><Input muted value="Ontario" /></Field>
      <Field label="Visit mode"><Input muted value="In person" /></Field>
    </span>
    <Stat label="Billing PIN" value="9858 2104" />
  </div>,

  // From the Clinical follow-up panel: each follow-up's date, status and treatment outcome.
  followupTracking: <div className={styles.panel}>
    <Head title="Follow up" note="Patient progress and outcomes" />
    <Rows rows={[
      { title: "23.04.12", detail: "Satisfactory", status: "Followup Scheduled", tone: "info" },
      { title: "23.04.15", detail: "Satisfactory", status: "Recovered · Complete", tone: "ok" },
      { title: "23.04.20", detail: "Requires attention", status: "Persistent Symptoms", tone: "warn" },
    ]} />
  </div>,

  // From the Assure dashboard's "Needs your attention" list.
  correctiveActions: <div className={styles.panel}>
    <Head title="Needs your attention" note="2 open" />
    <Rows rows={[
      { title: "Monthly CQI meeting", detail: "Follow-up not yet complete", status: "Overdue by 3 days", tone: "danger" },
      { title: "Incident INC-0214", detail: "Draft report to complete", status: "No deadline", tone: "neutral" },
    ]} />
  </div>,

  unlimitedUsers: <div className={styles.panel}>
    <Rows rows={[
      { title: "Priya Shah", detail: "Pharmacist", lead: <Avatar initials="PS" /> },
      { title: "Daniel Wong", detail: "Technician", lead: <Avatar initials="DW" /> },
      { title: "Amara Okafor", detail: "Assistant", lead: <Avatar initials="AO" /> },
    ]} />
    <span className={styles.buttonRow}><Button outline><Glyph name="plus" />Invite user</Button></span>
  </div>,

  quickSetup: <div className={styles.panel}>
    <Head title="Setup" note="Day 1 · 2 of 3" />
    <Checkbox checked label="Import your patients" />
    <Checkbox checked label="Choose your services" />
    <Checkbox label="Open your calendar for booking" />
  </div>,
} satisfies Partial<Record<SceneKey, ReactNode>>;


const moreLabels = {
  quickVaccineFlow: "Quick Complete for a publicly funded flu vaccine: screening and consent done, route and site filled in, and the Complete appointment button",
  vaccineAutofill: "Saved vaccine preferences for the season: vaccine, lot and expiry fill in on every visit",
  vaccineEditVisit: "Changing the injection site for one visit without changing the saved preference",
  injections: "The medicine details of a Prolia injection: strength, DIN, lot, expiry date and site of administration",
  groupBooking: "One group booking for three family members, each at their own time and with their own record",
  walkIn: "Ahmed Khan as a walk-in at 2:10 pm, added to today's calendar",
  doseReminders: "A patient's inbox with an unread dose reminder from Northfield Pharmacy at the top: time for the second Shingrix dose",
  reminderBookingLink: "Choosing a time for the next dose from the reminder",
  doseElsewhere: "A patient reporting the dose was given at another clinic",
  reminderHistory: "Reminders sent to a patient, each with its status",
  poct: "Recording a blood glucose result with the testing device",
  poctDevices: "Three registered testing devices, one due for a check",
  poctWorkflows: "The diabetes-enhanced testing workflow with its extra checks",
  poctPhysicianReport: "A one-page physician report of a blood glucose test, faxed to the family physician and delivered",
  poctPatientReport: "The email open in the patient's mail app: Northfield Pharmacy writes that their blood glucose result is ready, with the report attached as a PDF",
  csvImport: "A CSV export of 2,418 patients uploaded successfully, with its columns matched to ZeeNovo and ready to import",
  familyDoctor: "Looking up the family physician by name: their name, registration number, city, phone and fax filled in",
  preVisitQuestionnaire: "A patient answering intake questions before the visit",
  readyForPharmacist: "Intake complete and the visit marked ready for the pharmacist",
  voiceBooking: "A patient booking an appointment by speaking on the ZeeNovo booking screen of their phone",
  trendDashboards: "The number of incidents by month from July to September",
  contributingFactors: "The contributing factors that come up most often",
  discovery: "Incident discovery by patient, pharmacist and nurse",
  patientDemographics: "Patients involved in incidents, by age",
  complianceDashboard: "A follow-up success rate of 75% and a pharmacy safety score of 46 out of 100",
  rca: "A root cause analysis for a wrong-strength incident: a low risk score of 6, two critical gaps found by the 5 Whys, and an action plan to create",
  caseManagement: "Incident cases with owners and statuses",
  actionPlans: "An action plan with three steps, two done",
  deidentify: "Patient and staff details hidden in shared reports",
  minimumCohort: "A map of completed services by province, with Saskatchewan shown as insufficient data",
  suppression: "The member pharmacy table, with small pharmacies' figures hidden as insufficient data",
  privacyFilters: "Bookings by origin, with the ZeeNovo directory hidden as insufficient data",
  privacyBroaderCuts: "Assessments by condition, with smaller conditions grouped and shingles hidden as insufficient data",
  noPatientData: "Patient details that are never shown on the dashboard",
  privacySameRules: "The markers used for hidden figures: insufficient data, not recorded, and nothing to measure",
  privacyContext: "Appointment completion for each pharmacy, shown as a rate with the counts behind it",
  performanceView: "Estimated revenue for the month by service",
  billingPins: "The billing PIN shown for a minor ailment visit in Ontario",
  followupTracking: "Three follow-ups with their status and treatment outcome: scheduled, recovered and complete, and persistent symptoms",
  correctiveActions: "Items needing attention: a monthly CQI meeting overdue by 3 days and a draft incident report",
  unlimitedUsers: "Team members with their roles and an invite button",
  quickSetup: "A three-step setup checklist, two steps done on day one",
} satisfies Partial<Record<SceneKey, string>>;

export const scenes: Record<SceneKey, ReactNode> = { ...portalScenes, ...minorScenes, ...vaccinationScenes, ...reminderScenes, ...testingScenes, ...appointmentScenes, ...analyticsScenes, ...incidentScenes, ...privacyScenes, ...ownerScenes };
export const sceneLabels: Record<SceneKey, string> = { ...portalLabels, ...moreLabels };
