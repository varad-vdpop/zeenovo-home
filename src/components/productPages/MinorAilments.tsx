import Image from "next/image";
import ScrollFade from "@/components/ScrollFade";
import { MinorHeroAssessment, MinorHeroRecord, MinorPhysicianHandoff, MinorFollowup } from "@/components/MinorAilmentsUi";
import MinorScreeningPreview from "@/components/MinorScreeningPreview";
import { lines } from "@/components/blocks/lines";
import { icons } from "@/components/blocks/media";
import { imageOf } from "@/components/blocks/types";
import type * as T from "@/components/blocks/types";
import styles from "@/components/blocks/styles/minorAilments.module.css";
import { capabilityIcons, conditionIcons } from "./icons";

const asset = (name: string) => `/assets/minor-ailments/${name}`;

const capabilityTones = [styles.intake, styles.safety, styles.treatment, styles.record];

export function MinorAilmentsHero({ block }: { block: T.MinorAilmentsHeroBlock }) {
  const person = imageOf(block.person);
  return <section className={styles.hero} aria-labelledby="minor-title">
    <Image className={styles.heroPattern} src={asset("hero-pattern.svg")} alt="" width={1356} height={819} priority />
    <Image className={styles.heroEllipse} src={asset("hero-ellipse.svg")} alt="" width={619} height={619} />
    <Image className={styles.heroSmallEllipse} src={asset("hero-small-ellipse.svg")} alt="" width={87} height={87} />
    <div className={styles.heroCopy}>
      <span className={`tag hero-pill ${styles.heroEnter}`}><span aria-hidden="true">★</span>{block.eyebrow}</span>
      <h1 className={`${styles.heroHeading} ${styles.heroEnter}`} id="minor-title">{lines(block.title)}</h1>
      <p className={`${styles.heroDescription} ${styles.heroEnter}`}>{block.description}</p>
      <div className={`${styles.heroActions} ${styles.heroEnter}`}>
        <a data-cta className={styles.heroButton} href={block.primary.href}>
          <Image data-cta-icon src="/assets/zeenovo-nav-arrow-primary.svg" alt="" width={24} height={24} />{block.primary.label}
        </a>
        <a data-cta className={`${styles.heroButton} ${styles.heroOutline}`} href={block.secondary.href}>
          <Image data-cta-icon src="/assets/zeenovo-nav-arrow-outline.svg" alt="" width={24} height={24} />{block.secondary.label}
        </a>
      </div>
    </div>
    <Image className={styles.heroWoman} src={person.src} alt={person.alt} width={401} height={500} priority />
    <MinorHeroAssessment className={styles.heroAssessment} />
    <MinorHeroRecord className={styles.heroRecord} />
  </section>;
}

export function MinorAilmentsCapabilities({ block }: { block: T.MinorAilmentsCapabilitiesBlock }) {
  return <section className={styles.capabilities} id="minor-capabilities" aria-labelledby="capabilities-title">
    <div className={styles.sectionInner}>
      <ScrollFade as="div" className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>{block.eyebrow}</p><h2 id="capabilities-title">{lines(block.title)}</h2></div>
        {block.side && <p>{block.side}</p>}
      </ScrollFade>
      <div className={styles.capabilityGrid}>{block.cards.map((item, index) => <ScrollFade as="article" className={`${styles.capabilityCard} ${capabilityTones[index % capabilityTones.length]}`} delay={index * 60} responsiveDelay key={item.title}>
        <span className={styles.capabilityNumber}>{String(index + 1).padStart(2, "0")}</span>
        <Image src={capabilityIcons[item.icon]} alt="" width={64} height={64} />
        <div><h3>{item.title}</h3><p>{item.text}</p></div>
      </ScrollFade>)}</div>
    </div>
  </section>;
}

export function MinorAilmentsConditions({ block }: { block: T.MinorAilmentsConditionsBlock }) {
  return <section className={styles.conditions} aria-labelledby="conditions-title">
    <div className={styles.conditionsInner}>
      <ScrollFade as="div" className={styles.conditionHeading}>
        <div><p className={styles.mutedEyebrow}>{block.eyebrow}</p><h2 id="conditions-title">{lines(block.title)}</h2></div>
        {block.side && <p>{block.side}</p>}
      </ScrollFade>
      <div className={styles.conditionsGrid}>{block.groups.map((group, index) => <ScrollFade as="article" className={`${styles.conditionCard} ${index === 0 ? styles.conditionCardWide : ""}`} delay={index === 0 ? 0 : ((index - 1) % 2) * 60} responsiveDelay key={group.title}>
        <h3>{group.title}</h3>
        <ul>{group.conditions.map((condition) => <li key={condition.title}><span className={styles.conditionIcon}><Image src={conditionIcons[condition.icon]} alt="" width={34} height={34} /></span><span>{condition.title}</span></li>)}</ul>
      </ScrollFade>)}</div>
    </div>
  </section>;
}

export function MinorAilmentsAssessment({ block }: { block: T.MinorAilmentsAssessmentBlock }) {
  return <section className={styles.assessment} aria-labelledby="assessment-title">
    <div className={styles.assessmentInner}>
      <ScrollFade as="div" className={styles.assessmentCopy}>
        <p className={styles.eyebrow}>{block.eyebrow}</p>
        <h2 id="assessment-title">{lines(block.title)}</h2>
        <p className={styles.assessmentDescription}>{block.description}</p>
        <div className={styles.assessmentFeatures}>{block.rows.map((item) => <div className={styles.assessmentFeature} key={item.title}>
          <span><Image src={icons[item.icon]} alt="" width={39} height={39} /></span>
          <div><h3>{item.title}</h3><p>{item.text}</p></div>
        </div>)}</div>
      </ScrollFade>
      <div className={styles.assessmentArt}>
        <Image className={styles.assessmentPattern} src={asset("assessment-pattern.svg")} alt="" width={939} height={757} />
        <div className={styles.assessmentPanel}><MinorScreeningPreview className={styles.nativeAssessment} /></div>
      </div>
    </div>
  </section>;
}

export function MinorAilmentsAfterVisit({ block }: { block: T.MinorAilmentsAfterVisitBlock }) {
  const { physician, followup } = block;
  return <section className={styles.afterVisit} aria-labelledby="after-visit-title">
    <div className={styles.sectionInner}>
      <ScrollFade as="div" className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>{block.eyebrow}</p><h2 id="after-visit-title">{lines(block.title)}</h2></div>
        {block.side && <p>{block.side}</p>}
      </ScrollFade>
      <div className={styles.afterVisitCards}>
        <ScrollFade as="article" className={`${styles.afterVisitCard} ${styles.physicianCard}`} aria-labelledby="physician-card-title">
          <p className={styles.eyebrow}>{physician.eyebrow}</p>
          <h3 id="physician-card-title">{physician.title}</h3>
          <p className={styles.afterVisitDescription}>{physician.text}</p>
          <MinorPhysicianHandoff className={styles.afterVisitIllustration} />
        </ScrollFade>
        <ScrollFade as="article" className={`${styles.afterVisitCard} ${styles.followupCard}`} delay={60} responsiveDelay aria-labelledby="followup-card-title">
          <p className={styles.eyebrow}>{followup.eyebrow}</p>
          <h3 id="followup-card-title">{followup.title}</h3>
          <p className={styles.afterVisitDescription}>{followup.text}</p>
          <MinorFollowup className={styles.afterVisitIllustration} />
        </ScrollFade>
      </div>
    </div>
  </section>;
}
