import Image from "next/image";
import { lines } from "@/components/blocks/lines";
import { icons } from "@/components/blocks/media";
import type * as T from "@/components/blocks/types";
import styles from "@/components/blocks/styles/independentPharmacies.module.css";

export function IndependentWeek({ block }: { block: T.IndependentWeekBlock }) {
  return <section className={styles.betterWeek} aria-labelledby="better-week-title">
    <div className={styles.sectionRail}>
      <div className={styles.weekHeading}>
        <div><p>{block.eyebrow}</p><h2 id="better-week-title">{lines(block.title)}</h2></div>
        {block.side && <p>{block.side}</p>}
      </div>
      <div className={styles.weekCards}>
        {block.days.map((day, index) => <article key={day.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div className={styles.weekIcon}><Image src={icons[day.icon]} alt="" width={50} height={50} /></div>
          <div><h3>{day.title}</h3><p>{day.text}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}
