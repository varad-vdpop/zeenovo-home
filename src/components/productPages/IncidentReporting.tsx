import Image from "next/image";
import Link from "next/link";
import AssureAnalyticsPreview from "@/components/AssureAnalyticsPreview";
import Icon from "@/components/Icon";
import { lines } from "@/components/blocks/lines";
import { imageOf } from "@/components/blocks/types";
import type * as T from "@/components/blocks/types";
import IncidentAfterVisitPanels from "./IncidentAfterVisitPanels";
import IncidentAnalyticsPanels from "./IncidentAnalyticsPanels";
import styles from "./incidentReporting.module.css";

function Arrow() {
  return <span data-cta-icon aria-hidden="true"><Icon /></span>;
}

function SplitHeading({ id, block }: { id: string; block: { eyebrow: string; title: string; side?: string | null } }) {
  return <div className={styles.splitHeading}>
    <div><p>{block.eyebrow}</p><h2 id={id}>{lines(block.title)}</h2></div>
    {block.side && <span>{block.side}</span>}
  </div>;
}

export function IncidentHero({ block }: { block: T.IncidentHeroBlock }) {
  return <section className={styles.hero} aria-labelledby="incident-title">
    <div className={styles.heroBackdrop}>
      <Image className={styles.heroArt} src="/assets/incident-reporting-hero-art.svg" alt="" fill sizes="(max-width: 760px) 100vw, 1406px" priority />
    </div>
    <div className={styles.heroCopy}>
      <span className="tag hero-pill"><span aria-hidden="true">★</span>{block.eyebrow}</span>
      <h1 id="incident-title">{lines(block.title)}</h1>
      <p className={styles.heroDescription}>{block.description}</p>
      <div className={styles.heroActions}>
        <Link data-cta className={styles.primaryButton} href={block.primary.href}><Arrow />{block.primary.label}</Link>
        <Link data-cta className={styles.secondaryButton} href={block.secondary.href}><Arrow />{block.secondary.label}</Link>
      </div>
    </div>
    <div className={styles.heroDashboardShell}>
      <div className={styles.dashboardFrame}><AssureAnalyticsPreview /></div>
    </div>
  </section>;
}

export function IncidentAnalytics({ block }: { block: T.IncidentAnalyticsBlock }) {
  return <section className={styles.analytics} aria-labelledby="analytics-title">
    <SplitHeading id="analytics-title" block={block} />
    <IncidentAnalyticsPanels block={block} />
  </section>;
}

export function IncidentCompliance({ block }: { block: T.IncidentComplianceBlock }) {
  const list = imageOf(block.list);
  const photo = imageOf(block.photo);
  return <section className={styles.compliance} aria-labelledby="compliance-title">
    <SplitHeading id="compliance-title" block={block} />
    <div className={styles.complianceBody}>
      <Image src={list.src} alt={list.alt} width={list.width} height={list.height} />
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
    </div>
  </section>;
}

export function IncidentAfterVisit({ block }: { block: T.IncidentAfterVisitBlock }) {
  return <section className={styles.afterVisit} aria-labelledby="after-visit-title">
    <div className={styles.sectionHeading}><p>{block.eyebrow}</p><h2 id="after-visit-title">{lines(block.title)}</h2></div>
    <IncidentAfterVisitPanels block={block} />
  </section>;
}
