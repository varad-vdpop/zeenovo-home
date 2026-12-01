import type { ReactNode } from "react";
import styles from "./AppointmentFlow.module.css";

// An appointment in ZeeNovo Clinical, as the product draws it inside the app shell (AppScreen): the summary strip
// across the top (patient, service, billing PIN, status, slot), the visit's steps down the left, the open step's card
// with its pale blue title band, and Back and Next under it. Sizes are in --u, set by the screen that uses it.

const icon = {
  check: "m6 12.5 4 4 8-9",
  back: "m15 6-6 6 6 6",
  next: "m9 6 6 6-6 6",
} as const;

function Glyph({ name }: { name: keyof typeof icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={icon[name]} /></svg>;
}

// The medicine injection visit's steps, in the product's order. A step that was skipped keeps its number.
export const injectionSteps = ["Profile", "Patient screening", "Request prescription", "Family Physician", "Medicine injection details", "Monitoring", "Complete", "Communication", "Dose Reminders"];

type Props = {
  steps: readonly string[];
  /** Steps completed on this visit; the rest show their number. */
  done: readonly string[];
  current: string;
  summary: readonly (readonly [string, string])[];
  title: ReactNode;
  /** Shown at the right of the card's title band, e.g. an "Add dose" button. */
  titleAction?: ReactNode;
  next: ReactNode;
  children: ReactNode;
};

export default function AppointmentFlow({ steps, done, current, summary, title, titleAction, next, children }: Props) {
  return <>
    <div className={styles.summary}>
      {summary.map(([label, value]) => <span key={label}><small>{label}</small><b>{value}</b></span>)}
    </div>
    <div className={styles.body}>
      <ol className={styles.steps}>
        {steps.map((step, index) => {
          const isDone = done.includes(step);
          const nextDone = index < steps.length - 1 && isDone && done.includes(steps[index + 1]);
          return <li key={step} className={`${isDone ? styles.done : ""} ${step === current ? styles.current : ""} ${nextDone ? styles.linked : ""}`}>
            <span className={styles.dot}>{isDone ? <Glyph name="check" /> : index + 1}</span>{step}
          </li>;
        })}
      </ol>
      <div className={styles.column}>
        <section className={styles.card}>
          <p className={styles.band}><span>{title}</span>{titleAction}</p>
          <div className={styles.content}>{children}</div>
        </section>
        <div className={styles.actions}>
          <span className={styles.back}><Glyph name="back" />Back</span>
          <span className={styles.next}>{next}</span>
        </div>
      </div>
    </div>
  </>;
}
