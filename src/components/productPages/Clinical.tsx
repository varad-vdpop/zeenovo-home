import Image from "next/image";
import ScrollFade from "@/components/ScrollFade";
import RevealSequence from "@/components/RevealSequence";
import { ClinicalHeroFlags, ClinicalHeroTimer } from "@/components/ClinicalHeroVisuals";
import ClinicalProfilePreview from "@/components/ClinicalProfilePreview";
import ClinicalFlowPreview from "@/components/ClinicalFlowPreview";
import ClinicalFollowupPreview from "@/components/ClinicalFollowupPreview";
import { lines } from "@/components/blocks/lines";
import { icons, tileIcons } from "@/components/blocks/media";
import { imageOf } from "@/components/blocks/types";
import type * as T from "@/components/blocks/types";
import styles from "@/components/blocks/styles/clinical.module.css";
import { clinicalConditionIcons, connectedIcons, serviceIcons, vaccineIcons } from "./icons";

const a = (name: string) => `/assets/clinical/${name}`;

const arrows = {
  purple: "/assets/zeenovo-nav-arrow-outline.svg",
  white: "/assets/zeenovo-nav-arrow-primary.svg",
  dark: "/assets/f8683db4-d9e8-40c7-bdd8-b73e078b4cb5.svg",
};

function Arrow({ tone = "purple" }: { tone?: keyof typeof arrows }) {
  return <Image data-cta-icon src={arrows[tone]} alt="" aria-hidden="true" className={styles.arrow} width={24} height={24} />;
}

function FeatureRows({ rows }: { rows: T.ClinicalWorkflowBlock["rows"] }) {
  return rows.map((item) => <div className={styles.featureRow} key={item.title}>
    <span className={styles.featureIcon}><Image src={icons[item.icon]} alt="" width={39} height={39} /></span>
    <span><strong>{item.title}</strong><small>{item.text}</small></span>
  </div>);
}

function SplitHeading({ id, block }: { id: string; block: { eyebrow: string; title: string; side?: string | null } }) {
  return <ScrollFade as="div" className={styles.splitHeading}>
    <div><p className={styles.eyebrow}>{block.eyebrow}</p><h2 id={id}>{lines(block.title)}</h2></div>
    {block.side && <p>{block.side}</p>}
  </ScrollFade>;
}

export function ClinicalHero({ block }: { block: T.ClinicalHeroBlock }) {
  const person = imageOf(block.person);
  return <section className={styles.hero} aria-labelledby="clinical-title">
    <Image className={styles.heroWave} src={a("hero-wave.svg")} alt="" width={480} height={819} priority />
    <Image className={styles.heroEllipse} src={a("hero-ellipse.svg")} alt="" width={619} height={619} priority />
    <div className={styles.heroCopy}>
      <span className={`tag hero-pill ${styles.heroEnter}`}><span aria-hidden="true">★</span>{block.eyebrow}</span>
      <h1 className={styles.heroEnter} id="clinical-title">{lines(block.title)}</h1>
      <p className={`${styles.heroEnter} ${styles.heroDescription}`}>{block.description}</p>
      <div className={`${styles.heroActions} ${styles.heroEnter}`}>
        <a data-cta className={styles.primaryButton} href={block.primary.href}><Arrow tone="white" />{block.primary.label}</a>
        <a data-cta className={styles.outlineButton} href={block.secondary.href}><Arrow />{block.secondary.label}</a>
      </div>
    </div>
    <div className={styles.heroVisual}>
      <ClinicalHeroFlags />
      <Image className={styles.heroPharmacist} src={person.src} alt={person.alt} width={person.width} height={person.height} sizes="(max-width: 760px) 245px, 424px" priority />
      <ClinicalHeroTimer />
      <Image className={styles.heroConnectedBadge} src={a("hero-connected-badge.svg")} alt="One connected clinical workflow" width={240} height={36} priority />
    </div>
  </section>;
}

export function ClinicalServices({ block }: { block: T.ClinicalServicesBlock }) {
  return <section className={styles.services} id="clinical-services" aria-labelledby="clinical-services-title">
    <div className={styles.sectionInner}>
      <SplitHeading id="clinical-services-title" block={block} />
      <div className={styles.serviceGrid}>
        {block.services.map((service, index) => <ScrollFade as="article" className={`${styles.serviceCard} ${styles[service.tone]}`} delay={index * 60} responsiveDelay key={service.title}>
          <div className={styles.serviceTop}><span>{String(index + 1).padStart(2, "0")}{service.badge && ` · ${service.badge}`}</span><span className={styles.serviceArrow}><Arrow /></span></div>
          <div className={styles.serviceBottom}><Image src={serviceIcons[service.icon]} alt="" width={48} height={48} /><h3>{service.title}</h3></div>
        </ScrollFade>)}
      </div>
    </div>
  </section>;
}

export function ClinicalMinorAilments({ block }: { block: T.ClinicalMinorAilmentsBlock }) {
  const photo = imageOf(block.photo);
  return <section className={styles.minor} aria-labelledby="minor-title">
    <Image className={styles.minorWave} src={a("minor-wave.svg")} alt="" width={1440} height={395} />
    <div className={styles.minorInner}>
      <SplitHeading id="minor-title" block={block} />
      <div className={styles.minorBody}>
        <ScrollFade as="div" className={styles.minorPhoto}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 444px" /></ScrollFade>
        <ScrollFade as="div" className={styles.conditionArea} delay={60} responsiveDelay>
          <div className={styles.conditionGrid}>{block.conditions.map((condition) => <div className={styles.condition} key={condition.title}>
            <span className={styles.conditionIcon}><Image src={clinicalConditionIcons[condition.icon]} alt="" width={34} height={34} /></span><span>{condition.title}</span>
          </div>)}</div>
          <a data-cta className={styles.seeAll} href={block.action.href}><Arrow />{block.action.label}</a>
        </ScrollFade>
      </div>
    </div>
  </section>;
}

export function ClinicalMoreServices({ block }: { block: T.ClinicalMoreServicesBlock }) {
  const { vaccinations, prescriptions, appointments } = block;
  const person = imageOf(vaccinations.person);
  return <section className={styles.moreServices} aria-labelledby="more-services-title">
    <div className={styles.sectionInner}>
      <ScrollFade as="div">
        <p className={styles.eyebrow}>{block.eyebrow}</p>
        <h2 id="more-services-title">{lines(block.title)}</h2>
      </ScrollFade>
      <div className={styles.moreCards}>
        <ScrollFade as="article" className={styles.vaccinationCard}>
          <Image className={styles.vaccinationEllipse} src={a("vaccination-ellipse.svg")} alt="" width={612} height={612} />
          <h3>{vaccinations.title}</h3><p>{vaccinations.text}</p>
          <div className={styles.vaccinePills}>
            {vaccinations.vaccines.map((vaccine) => <span key={vaccine.title}><i><Image src={vaccineIcons[vaccine.icon]} alt="" width={24} height={24} /></i>{vaccine.title}<Arrow tone="dark" /></span>)}
          </div>
          <Image className={styles.vaccinationPerson} src={person.src} alt={person.alt} width={310} height={413} />
        </ScrollFade>
        <ScrollFade as="article" className={styles.prescriptionCard} delay={60} responsiveDelay>
          <h3>{prescriptions.title}</h3><p>{prescriptions.text}</p>
          <div className={styles.prescriptionList}>{prescriptions.requests.map((item) => <div className={styles.prescriptionRow} key={item.title}>
            <span className={styles.prescriptionIcon}><Image src={tileIcons[item.icon]} alt="" width={18} height={18} /></span><strong>{item.title}</strong><Arrow tone="dark" /><small>{item.detail}</small>
          </div>)}</div>
        </ScrollFade>
      </div>
      <ScrollFade as="article" className={styles.bookingCard}>
        <Image className={styles.bookingWave} src={a("booking-wave.svg")} alt="" width={684} height={246} />
        <h3>{appointments.title}</h3>
        <p>{appointments.text}</p>
        <div className={styles.bookingFeatures}>{appointments.features.map((item, index) => <span className={index === 0 ? styles.bookingActive : ""} key={item.title}>
          <i><Image src={tileIcons[item.icon]} alt="" width={18} height={18} /></i>{item.title}
        </span>)}</div>
      </ScrollFade>
    </div>
  </section>;
}

export function ClinicalWorkflow({ block }: { block: T.ClinicalWorkflowBlock }) {
  return <section className={styles.workflow} aria-labelledby="workflow-title">
    <div className={styles.workflowPatterns} aria-hidden="true">
      <Image className={styles.workflowLines} src={a("workflow-lines.svg")} alt="" width={939.707} height={757.707} />
      <Image className={styles.workflowBottomLines} src={a("workflow-lines.svg")} alt="" width={939.707} height={757.707} />
    </div>
    <div className={styles.workflowInner}>
      <ScrollFade as="div" className={styles.workflowCopy}>
        <p className={styles.eyebrow}>{block.eyebrow}</p>
        <h2 id="workflow-title">{lines(block.title)}</h2>
        <p className={styles.workflowDescription}>{block.description}</p>
        <div className={styles.workflowFeatures}><FeatureRows rows={block.rows} /></div>
      </ScrollFade>
      <RevealSequence as="div" className={styles.workflowArt} duration={500}>
        <div className={styles.workflowForm} data-reveal="fade"><ClinicalProfilePreview /></div>
        <div className={styles.redFlag} data-reveal="fade">
          <div className={styles.redFlagContent}>
            <div className={styles.redFlagHeading}><Image src={a("workflow-ui-shield.svg")} alt="" width={24} height={24} /><strong>Red flag identified</strong></div>
            <p>The next question adapts automatically.</p>
          </div>
        </div>
      </RevealSequence>
    </div>
  </section>;
}

export function ClinicalAfterAssessment({ block }: { block: T.ClinicalAfterAssessmentBlock }) {
  const { patients, documentation } = block;
  const reminders = imageOf(patients.image);
  return <section className={styles.afterAssessment} aria-labelledby="after-assessment-title">
    <div className={styles.sectionInner}>
      <ScrollFade as="div">
        <p className={styles.eyebrow}>{block.eyebrow}</p>
        <h2 id="after-assessment-title">{lines(block.title)}</h2>
      </ScrollFade>
      <div className={styles.assessmentCards}>
        <ScrollFade as="article" className={styles.patientCard}>
          <h3>{patients.title}</h3><p>{patients.text}</p>
          <ul>{patients.chips.map((item) => <li key={item.title}><i><Image src={icons[item.icon]} alt="" width={17} height={17} /></i>{item.title}</li>)}</ul>
          <Image className={styles.remindersImage} src={reminders.src} alt={reminders.alt} width={reminders.width} height={reminders.height} />
        </ScrollFade>
        <ScrollFade as="article" className={styles.documentationCard} delay={60} responsiveDelay>
          <h3>{documentation.title}</h3><p>{documentation.text}</p>
          <div className={styles.documentFeatures}>{documentation.chips.map((item) => <div key={item.title}><i><Image src={icons[item.icon]} alt="" width={17} height={17} /></i><strong>{item.title}</strong></div>)}</div>
          <div className={styles.flowPreview}><ClinicalFlowPreview /></div>
        </ScrollFade>
      </div>
    </div>
  </section>;
}

export function ClinicalFollowup({ block }: { block: T.ClinicalFollowupBlock }) {
  return <section className={styles.followup} aria-labelledby="followup-title">
    <div className={styles.followupInner}>
      <RevealSequence as="div" className={styles.followupVisual} duration={500}><div className={styles.followupPreview} data-reveal="fade"><ClinicalFollowupPreview /></div></RevealSequence>
      <ScrollFade as="div" className={styles.followupCopy} delay={60} responsiveDelay>
        <p className={styles.eyebrow}>{block.eyebrow}</p>
        <h2 id="followup-title">{lines(block.title)}</h2>
        <p className={styles.followupDescription}>{block.description}</p>
        <div className={styles.followupFeatures}><FeatureRows rows={block.rows} /></div>
      </ScrollFade>
    </div>
  </section>;
}

export function ClinicalConnected({ block }: { block: T.ClinicalConnectedBlock }) {
  return <section className={styles.connected} aria-labelledby="connected-title">
    <Image className={styles.connectedWave} src={a("connected-wave.svg")} alt="" width={745} height={525} />
    <div className={styles.sectionInner}>
      <ScrollFade as="div">
        <p className={styles.eyebrow}>{block.eyebrow}</p>
        <h2 id="connected-title">{lines(block.title)}</h2>
      </ScrollFade>
      <div className={styles.connectedSteps}>{block.steps.map((step, index) => <ScrollFade as="div" className={styles.stepWrap} delay={index * 60} responsiveDelay key={step.title}>
        <div className={`${styles.connectedStep} ${styles[`step${index + 1}`]}`}><i><Image src={connectedIcons[step.icon]} alt="" width={22} height={22} /></i><strong>{step.title}</strong></div>
        {index < block.steps.length - 1 && <Image className={styles.stepArrow} src="/assets/zeenovo-nav-arrow-primary.svg" alt="" aria-hidden="true" width={20} height={20} />}
      </ScrollFade>)}</div>
    </div>
  </section>;
}
