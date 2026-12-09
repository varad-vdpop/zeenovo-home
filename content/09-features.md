# Feature inventory

A snapshot from before the CMS migration. The feature catalogue now lives in the CMS (Features collection); the last column shows where each feature appeared at the time.

## Clinical

| Feature | Description | Source | Pages |
|---|---|---|---|
| Adaptive assessments | Questions change with the patient's sex and each answer, and the next relevant question is suggested automatically. | STG | `/solutions/independent-pharmacies`, `/products/clinical` |
| Province-specific logic | Each assessment follows the scope, conditions and terminology of the province the pharmacist practises in. | OLD | `/products/clinical` |
| Smart red flags | Red flags are raised automatically from the answers given, with referral criteria shown where the decision is made. | OLD | `/solutions/independent-pharmacies`, `/products/clinical` |
| Patient health flags | Pregnancy, breastfeeding, allergies, immunocompromised status and existing diagnoses are flagged on the record. | DES | `/products/clinical`, `/products/clinical/minor-ailments` |
| Pre-visit questionnaire | Patients answer intake questions before the visit, so the consultation starts with their history already captured. | OLD | `/products/clinical/appointments`, `/solutions/patients`, `/products/clinical` |
| Guided treatment paths | Treatment and self-care options are laid out by condition. The pharmacist confirms or changes every step. | OLD | `/products/clinical` |
| 28 minor ailment conditions | Skin, infection, digestive, pain, respiratory, women's health and oral conditions, shown according to your province's list. | DES | `/solutions/independent-pharmacies`, `/products/clinical` |
| Saved directions by condition | Pick the medicine and directions from your pharmacy's saved presets. You confirm or change every step. | STG | `/solutions/independent-pharmacies`, `/products/clinical`, `/products/clinical/minor-ailments` |
| Multiple SIGs per platform | Directions are formatted for the prescribing platform your pharmacy uses. | STG | `/products/clinical` |
| Custom drug selection | Choose any medicine and directions when your saved presets don't fit the patient. | STG | `/products/clinical`, `/products/clinical/minor-ailments` |
| Self-care suggestions | Self-care advice for the condition appears beside the treatment options and is included in the record. | STG | `/products/clinical`, `/products/clinical/minor-ailments` |
| Prescription requests | New, refill, renewal and transfer requests from your website and the Patient Portal arrive in one queue, each with a clear status. | OLD | `/products/sites`, `/products/clinical` |
| Customizable calendar | Time slots by pharmacist and by service, with time blocks and multi-staff scheduling. | OLD | `/products/clinical` |
| Walk-in intake | Staff see a walk-in now or book the patient for a later time, on the same calendar as online bookings. | OLD | `/products/clinical/vaccinations`, `/products/clinical` |
| Waitlist | Patients join a waitlist when a service is full, and get a link to book. | OLD | `/products/sites`, `/solutions/independent-pharmacies`, `/products/clinical` |
| Group booking | Book a family or a clinic group in one appointment, with a separate record for each person. | OLD | `/products/clinical/vaccinations`, `/products/sites`, `/solutions/independent-pharmacies`, `/solutions/patients`, `/products/clinical` |
| Holiday management | Block dates once and every service and team calendar updates. | OLD | `/products/clinical` |
| Bulk service control | Enable, disable or waitlist several services at once. | STG | `/products/clinical` |
| Per-service booking links | Every service has its own booking link to share on social media, by email or in ads. | STG | `/products/sites`, `/solutions/independent-pharmacies`, `/products/clinical` |
| Booking source tracking | Each appointment records where it came from: website, portal, voice, walk-in, staff, referral or campaign link. | ENT | `/products/clinical` |
| CSV patient import | Import your patient list from a CSV export of your pharmacy management system. Booking finds the patient instantly. | STG | `/products/clinical/appointments`, `/solutions/independent-pharmacies`, `/products/clinical` |
| Automated follow-ups | Patients receive follow-up questions by email, through a secure link. Only flagged responses go to a pharmacist for review. | STG | `/solutions/independent-pharmacies`, `/products/clinical`, `/products/clinical/minor-ailments` |
| Follow-up tracking and outcomes | See follow-up status and record the outcome as resolved, improved, unchanged or worse, on the original visit. | DES | `/solutions/pharmacy-owners`, `/products/clinical` |
| Follow-up scheduling | Schedule the next check at the end of a visit, with a clear date for the team. | OLD | `/products/clinical` |
| Dose reminders | Second doses, boosters and injection series are reminded by email when the next dose is due. | OLD | `/products/clinical/follow-up-and-reminders`, `/solutions/independent-pharmacies`, `/products/clinical` |
| Family physician lookup | The patient's family physician is found within the flow, saved, and reused at every visit and fax. | STG | `/products/clinical/appointments`, `/products/clinical` |
| Patient relationship management | Visit history, communication and follow-ups stay with the patient for continuity of care. | OLD | `/products/clinical` |
| Autofill preferences | Saved inputs fill repeat fields, so assessments move faster. | OLD | `/products/clinical` |
| Automated documentation | Every assessment generates its PDF documentation as the consultation happens. | OLD | `/solutions/independent-pharmacies`, `/products/clinical` |
| Built-in eFax | Fax the physician from the visit without leaving ZeeNovo, with a log of what was sent, when, and its status. | OLD | `/solutions/independent-pharmacies`, `/products/clinical` |
| Stored in Canada | Patient records are stored in Canada, with role-based access. | OLD | `/products/clinical` |
| Logged changes | Changes to records are logged. | OLD | `/products/clinical` |
| COVID-19, flu and other vaccines | Publicly funded flu and COVID-19, other routine and travel vaccines, and medicine injections, each with its own booking and record. | OLD | `/solutions/independent-pharmacies` |
| Saved vaccine preferences | Choose this season's vaccines and lots once. Vaccine, lot, expiry, route and site fill in on every visit. | STG | `/products/clinical/vaccinations` |
| Quick Complete | For publicly funded flu and COVID-19, the visit goes from screening to documented administration in a few clicks. | OLD | `/products/clinical/vaccinations` |
| Injection management | Medicine injections booked as a service, with dose series and rebooking links. | OLD | `/products/clinical/vaccinations` |
| MedsCheck reviews | Ontario MedsCheck reviews with Kroll medication history PDF import and the MedsCheck forms filled in. Early access. | ENT | `/products/clinical` |
| Point-of-care testing | Blood glucose, blood pressure, haemoglobin and COVID-19 results recorded on the visit, with a physician report to fax. Early access. | DES | `/products/clinical/point-of-care-testing` |
| Edit a single visit | Change one visit's vaccine details without changing your saved preferences. | PDF | `/products/clinical/vaccinations` |
| Booking link in every reminder | Patients book the next dose straight from the reminder email. | PDF | `/products/clinical/follow-up-and-reminders` |
| Dose given elsewhere | Patients can tell the pharmacy they've already had the dose somewhere else. | PDF | `/products/clinical/follow-up-and-reminders` |
| Reminder history | Every reminder sent is kept on the patient's record. | PDF | `/products/clinical/follow-up-and-reminders` |
| Ready for the pharmacist | Staff complete intake and mark the visit ready for the pharmacist. | PDF | `/products/clinical/appointments` |
| Device registry | Register your testing devices, with result fields your pharmacy sets up. | PDF | `/products/clinical/point-of-care-testing` |
| Standard and diabetes-enhanced workflows | A standard testing workflow, and an enhanced one for patients with diabetes. | PDF | `/products/clinical/point-of-care-testing` |
| Physician report by fax | A physician report from the test result, faxed from the same record. | PDF | `/products/clinical/point-of-care-testing` |
| Patient report by email | The patient receives a report of the result by email. | PDF | `/products/clinical/point-of-care-testing` |
| Estimated revenue | Estimated revenue for each completed visit, by service and by pharmacist, plus staff productivity and top services. | PDF | `/products/clinical` |
| Your claims, your system | ZeeNovo doesn't submit claims to OHIP, ODB or any payer. You bill through your own pharmacy system. | PDF | `/products/clinical` |
| Sign-in check | Staff sign in with a password plus a one-time code. | PDF | `/products/clinical` |
| Custom role permissions | Coming soon. Adjust what each role can do, within scope of practice. | PDF | `/products/clinical` |
| Duty PIN | Coming soon. The pharmacist on duty signs in to the shift with a PIN, so vaccines recorded by technicians carry the right pharmacist's name. | PDF | `/products/clinical` |

## Platform

| Feature | Description | Source | Pages |
|---|---|---|---|
| Unlimited users | Every team member has their own login and role, with no per-seat fees. | STG | `/solutions/independent-pharmacies`, `/solutions/pharmacy-owners`, `/products/clinical` |
| Set up in a day | Import patients, choose services and start booking, usually within one day. | STG | `/solutions/independent-pharmacies`, `/solutions/pharmacy-owners`, `/products/clinical` |
| Billing PIN on every visit | The billing PIN for the service, province, visit mode and outcome is shown on every visit. Fewer lookups. Fewer claim errors. | PDF | `/solutions/pharmacy-owners`, `/products/clinical` |

## Assure

| Feature | Description | Source | Pages |
|---|---|---|---|
| Near-miss reporting | Near misses get the same structured record as incidents. | STG | `/products/assure`, `/solutions/independent-pharmacies` |
| Guided reporting | Guided fields for severity, process stage, discovery, contributing factors, patient and medication details. | OLD | `/products/assure` |
| National reporting to ISMP Canada | Incident data is submitted to ISMP Canada's National Incident Data Repository. | OLD | `/products/assure` |
| De-identification | Patient and staff details are protected, so the team can report and learn safely. | STG | `/products/assure/incident-reporting` |
| Root cause analysis | A guided 5 Whys finds where in the process the gap occurred. | STG | `/products/assure/incident-reporting` |
| Contributing factors | Human, system and environmental contributing factors, chosen from a structured list. | STG | `/products/assure`, `/products/assure/analytics`, `/products/assure/incident-reporting` |
| Case management | Review, assign, filter and close cases, with notes and a status on every one. | STG | `/products/assure/incident-reporting` |
| Action plans and reminders | Every analysis becomes an action plan with owners, due dates and automatic reminders. | STG | `/products/assure/incident-reporting` |
| Trend dashboards | Incident trends by degree of harm, contributing factor, medication, process stage and discovery. | OLD | `/products/assure`, `/products/assure/analytics` |
| Performance at a glance | Follow-up success rate, pharmacy safety score and productivity on one view. | DES | `/solutions/pharmacy-owners` |
| SOP library and sign-off | Assign the current version, record each acknowledgement and keep the version history. | STG | `/products/assure`, `/solutions/independent-pharmacies` |
| CQI meetings | Attendees, minutes, linked incidents and follow-ups in one record. | STG | `/products/assure`, `/solutions/independent-pharmacies` |
| Corrective actions | Every corrective action has an owner, a due date, a status and a completion date. | ENT | `/products/assure`, `/solutions/pharmacy-owners` |
| Staff competency assessments | Role-based assessments scored by module, with a risk level: 43 modules and 258 questions across four roles. | ENT | `/products/assure` |
| ISMP Canada MSSA | ISMP Canada's validated Medication Safety Self-Assessment. Ask how ZeeNovo supports it. | STG | `/products/assure` |
| Pharmacy self-assessment | 63 questions across six safety domains, with a Pharmacy Safety Score, gaps by domain, an action plan and a PDF report. | STG | `/products/assure`, `/solutions/independent-pharmacies` |
| Individual logins | Every team member has a login of their own. | STG | `/products/assure` |
| Learnings recorded | The learning from each incident is recorded on the incident. | PDF | `/products/assure` |
| Compliance dashboard | Open incidents, SOP training and CQI follow-ups, shown as complete or overdue. | PDF | `/products/assure`, `/products/assure/analytics` |
| Discovery | Who caught each incident, and at which stage. | PDF | `/products/assure/analytics` |
| Patient demographics | Patient demographics across all incidents. | PDF | `/products/assure`, `/products/assure/analytics` |
| Refreshers from results | Assessment results point to the SOP or refresher to assign. | PDF | `/products/assure` |
| Competency reminders | Due-soon and overdue reminders for each assessment. Coming soon. | PDF | `/products/assure` |

## Sites

| Feature | Description | Source | Pages |
|---|---|---|---|
| Seven themes | Your name, logo and colours on one of seven themes, at your ZeeNovo web address. | STG | `/products/sites`, `/solutions/independent-pharmacies` |
| Live booking | Patients book online with screening questions, consent and a one-time code. | STG | `/products/sites`, `/solutions/independent-pharmacies` |
| Service on/off control | Turn a service on or off on the website from your dashboard, instantly. | STG | `/products/sites` |
| Category landing pages | Ready-made pages for vaccines, minor ailments and every other service category. | STG | `/products/sites` |
| Search-friendly | Fast, structured pages built to be found by patients searching locally. | OLD | `/products/sites` |
| Live sync with ZeeNovo | The site stays in step with your ZeeNovo services and calendar. | STG | `/products/sites` |
| Included with every plan | The website comes with every ZeeNovo plan. | STG | `/products/sites`, `/solutions/independent-pharmacies` |
| A page for each minor ailment | Created when you turn the service on, with your pharmacy's name, town and booking link. | PDF | `/products/sites` |
| About page drafted for you | Drafted from your hours, location and services. You edit it before publishing. No patient information is used. | PDF | `/products/sites` |
| Email and SMS confirmations | Patients get a booking confirmation by email and SMS. | PDF | `/products/sites` |
| Listed in ZeeNovo Central | Your pharmacy appears in the ZeeNovo Central directory. Launching soon. | PDF | `/products/sites` |

## Patient Portal

| Feature | Description | Source | Pages |
|---|---|---|---|
| Voice-based booking | Patients book by speaking in plain language. ZeeNovo matches the request to a service and an open time. | OLD | `/products/clinical/appointments`, `/products/sites`, `/products/patient-portal`, `/solutions/independent-pharmacies`, `/solutions/patients` |
| Manage appointments | Patients view, reschedule or cancel their own appointments. | STG | `/products/patient-portal`, `/solutions/patients` |
| Online prescription requests | Patients request prescriptions and track their status without calling. | STG | `/products/patient-portal`, `/solutions/patients` |
| Follow-up questions | Patients answer follow-up questions through a secure link. | STG | `/products/patient-portal`, `/solutions/patients` |
| Secure sign-in | Each patient signs in with an email, a password and a one-time code. | STG | `/products/patient-portal` |
| Next-dose booking | Patients respond to dose reminders and book the next dose. | PDF | `/products/patient-portal` |
| Profile and family physician | Patients keep their profile and family physician on file. | PDF | `/products/patient-portal` |

## Magistral

| Feature | Description | Source | Pages |
|---|---|---|---|
| Versioned master formulas | A new version for every change. Past batches keep the version they used. | PDF | `/products/magistral` |
| Second-pharmacist approval | Authors cannot approve their own formula. | PDF | `/products/magistral` |
| Cited beyond-use date | A cited beyond-use date reference is required before a formula goes active. | PDF | `/products/magistral` |
| Starter formula library | Adopt a starter formula and adapt it for your pharmacy. | PDF | `/products/magistral` |
| Scales to any batch size | With overage for capsules and liquids. | PDF | `/products/magistral` |
| Every common unit | q.s. and q.s. ad; % w/w, % w/v, % v/v, mg/mL, mg/g, ratio and mg per unit. | PDF | `/products/magistral` |
| Salt and potency correction | Salt-to-base conversion, and potency correction from the certificate of analysis. | PDF | `/products/magistral` |
| Capsules, suppositories and suspensions | Capsule count and filler weight, suppository base with displacement factors and mould calibration, and suspensions from crushed tablets. | PDF | `/products/magistral` |
| Minimum weighable quantity | Every quantity is checked against it, with a suggested trituration. | PDF | `/products/magistral` |
| Unsafe inputs refused | A negative q.s., a missing density, an unreferenced salt form or a drug that won't fit the mould. | PDF | `/products/magistral` |
| NAPRA risk assessment | A guided decision tree to Level A, B or C. The pharmacist answers each question, and the path is saved with the formula. | PDF | `/products/magistral` |
| Fixed batch stages | Materials, compounding, QC, verify and release, in that order. Voiding a batch needs a reason. | PDF | `/products/magistral` |
| PIN e-signatures | Each signature is stored with the signer's role. A second person verifies and releases. | PDF | `/products/magistral` |
| Release checks | Release is blocked until every QC check passes, every step is complete, a lot is assigned and the formula is cited. | PDF | `/products/magistral` |
| Competency gates | Staff with lapsed competency cannot sign. | PDF | `/products/magistral` |
| CAPA gates | A voided batch cannot be remade until its CAPA is closed. | PDF | `/products/magistral` |
| Post-release changes | Changes after release need an owner or manager PIN and a reason. | PDF | `/products/magistral` |
| Master ingredient list | Salt factor, density, controlled schedule and hazard fields for every ingredient. | PDF | `/products/magistral` |
| Certificates and safety data sheets | Certificates of analysis and SDS stored for each ingredient. | PDF | `/products/magistral` |
| Vendors and purchasing | Vendors, pack sizes, prices, purchase orders and receiving. | PDF | `/products/magistral` |
| Quarantine on receipt | Expired stock and out-of-range potency are rejected. | PDF | `/products/magistral` |
| Unusable lots blocked | Quarantined, expired or recalled lots cannot be selected. | PDF | `/products/magistral` |
| Low-stock flags | Reorder points, with lots listed by earliest expiry. | PDF | `/products/magistral` |
| Ingredient versions | Your pharmacy stays on its accepted version until a manager accepts an update. History is kept for past batches. | PDF | `/products/magistral` |
| Lot-to-patient tracing | Recall a lot and see the affected batches, the patients and the number to contact. | PDF | `/products/magistral` |
| Contacts and returns logged | Closing a recall needs a PIN, and only once every contact is logged. | PDF | `/products/magistral` |
| Temperature, cleaning and calibration logs | Hazardous handling logs too. An out-of-range temperature raises a deviation automatically. | PDF | `/products/magistral` |
| Equipment register | Calibration history for every device. Batches are blocked when the balance is out of calibration. | PDF | `/products/magistral` |
| Deviations, CAPA and complaints | Each e-signed, with periodic log reviews. Complaints link to a deviation and CAPA. | PDF | `/products/magistral` |
| Controlled substance register | Witnessed entries, reconciliation, and loss and theft reporting. | PDF | `/products/magistral` |
| Priced from the formula | The price is calculated from the formula's ingredients and quantities. | PDF | `/products/magistral` |
| Fees set once | Dispensing and compounding fees, including time-based fees. | PDF | `/products/magistral` |
| Consistent quotes | Every pharmacist quotes the same preparation the same way. | PDF | `/products/magistral` |

## Enterprise

| Feature | Description | Source | Pages |
|---|---|---|---|
| Your domain | Start on a ZeeNovo subdomain, such as yourgroup.zeenovo.com, and point your own domain to it later. | ENT | `/solutions/multi-location-groups` |
| Your brand | Group name, logo and colours across the platform. | ENT | `/solutions/multi-location-groups` |
| Service first | Patients pick the service, then the pharmacy. | ENT | `/solutions/multi-location-groups` |
| Only pharmacies that offer it | Pharmacies are listed by province and filtered by the chosen service. | ENT | `/solutions/multi-location-groups` |
| Booking in the pharmacy's own calendar | Uses each pharmacy's existing ZeeNovo booking flow. Nothing changes for the store team. | ENT | `/solutions/multi-location-groups` |
| ZeeNovo Central | Your pharmacies are listed in ZeeNovo's public directory, by location and service. | ENT | `/solutions/multi-location-groups` |
| Executive summary | Eight headline figures: active pharmacies, module adoption, services completed, unique patients, estimated service value, and appointment, follow-up and confirmed positive outcome rates. | ENT | `/solutions/multi-location-groups` |
| Reporting measures | Network status, adoption, participation, services, patients, utilization, value, appointments, booking origin, programs, follow-up and quality. | ENT | `/solutions/multi-location-groups` |
| Program drill-downs | Minor ailments, flu and COVID-19, medication reviews, and follow-up and outcomes, each on its own view. | ENT | `/solutions/multi-location-groups` |
| Location comparison | Member pharmacies compared on the same definitions and thresholds. | ENT | `/solutions/multi-location-groups` |
| Period-over-period comparison | Every figure compares with the previous period and breaks down by location where privacy thresholds allow. | ENT | `/solutions/multi-location-groups` |
| Estimated service value | Calculated from service values you set. Labelled as an estimate, not confirmed claims or payments. | ENT | `/solutions/multi-location-groups` |
| Network quality analytics | Incident and CQI activity, SOP completion, staff assessment and training, self-assessment, and corrective action completion, by network and pharmacy. | ENT | `/solutions/multi-location-groups` |
| Methodology page | Every calculation is documented, so a number means the same thing at network, province and pharmacy level. | ENT | `/solutions/multi-location-groups` |
| Excluded records listed | Records left out of a figure are listed, not silently dropped. | ENT | `/solutions/multi-location-groups` |
| Outcomes against valid responses | Response rate is shown beside outcome rate. Non-responders are never counted as successes. | ENT | `/solutions/multi-location-groups` |
| Minimum group size | Results appear only above a privacy threshold. Below it, the dashboard shows "insufficient data". | ENT | `/solutions/multi-location-groups` |
| Protected totals | A hidden figure can't be worked out from the totals around it. | ENT | `/solutions/multi-location-groups` |
| Protected filters and exports | No filter or export combination can cut a group below the threshold. | ENT | `/solutions/multi-location-groups` |
| Broader cuts when needed | Broad age bands, weekly or monthly periods and broader clinical categories replace narrower cuts. | ENT | `/solutions/multi-location-groups` |
| No patient identifiers | No names, health card numbers, contact details, exact dates of birth, medication names, assessment answers or free-text notes. No patient-level drill-down, even when the location is known. | ENT | `/solutions/multi-location-groups` |
| Same rules everywhere | Cards, charts, tables, comparisons, rankings and downloads follow the same privacy rules. | ENT | `/solutions/multi-location-groups` |
| Full context on every percentage | Numerator, denominator and response rate are shown with every rate. | ENT | `/solutions/multi-location-groups` |
| Logged access | Role-based access, with access and export logs. | ENT | `/solutions/multi-location-groups` |
| One inbox per pharmacy | Group and ZeeNovo messages arrive in the same communication tab on the pharmacy dashboard. | ENT | `/solutions/multi-location-groups` |
| Targeted sends | Send to the whole network, one province or one pharmacy. | ENT | `/solutions/multi-location-groups` |
| Categories and email nudges | Messages are categorised, for example formulary updates and general updates. Email only flags that a message is waiting. | ENT | `/solutions/multi-location-groups` |
| Acknowledgement reports | See which pharmacies have read each message. | ENT | `/solutions/multi-location-groups` |
| Member import | Send your member list. ZeeNovo imports the locations and sends the invitations. | ENT | `/solutions/multi-location-groups` |
| Location status | Invited, onboarding, activated, inactive or suspended. Activation is reported separately from clinical activity. | ENT | `/solutions/multi-location-groups` |
| Configuration | Group name, logo, colours, domain and the service values used to estimate care delivered. | ENT | `/solutions/multi-location-groups` |
| Roles and capabilities | Reporting is always on. Communication, network, user, brand and domain rights are granted per user. | ENT | `/solutions/multi-location-groups` |
| One Primary Admin, always | Transferable to another active admin, never removed. Only the Primary Admin manages brand and domain or forces a lockout. | ENT | `/solutions/multi-location-groups` |
| Separate support access | ZeeNovo support access is separate from enterprise roles and logged separately. | ENT | `/solutions/multi-location-groups` |

Source codes: OLD = zeenovo.com, STG = staging build, ENT = Enterprise Module proposal, DES = approved design, PDF = ZeeNovo website content (Nov 2026), DUMMY = placeholder.
