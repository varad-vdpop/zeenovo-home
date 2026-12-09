import Image from "next/image";
import Link from "next/link";
import FinalCta from "@/components/FinalCta";
import HomeProductCards from "@/components/HomeProductCards";
import ScrollFade from "@/components/ScrollFade";
import { ClinicalHeroFlags, ClinicalHeroTimer } from "@/components/ClinicalHeroVisuals";
import c from "@/components/blocks/styles/clinical.module.css";
import m from "@/components/blocks/styles/minorAilments.module.css";
import i from "@/components/blocks/styles/independentPharmacies.module.css";
import b from "./blocks.module.css";
import fh from "./formHero.module.css";
import s from "./sections.module.css";
import { icons, tileIcons } from "./media";
import ArticleGrid from "./ArticleGrid";
import JournalIndex from "./JournalIndex";
import DocumentView from "@/components/article/DocumentView";
import RoleShowcase from "@/components/RoleShowcase";
import SitesPreview from "@/components/SitesPreview";
import CentralPreview from "@/components/CentralPreview";
import AppointmentsPreview from "@/components/AppointmentsPreview";
import SceneBento from "@/components/SceneBento";
import VoicePhoneArt from "@/components/VoicePhoneArt";
import ClinicalFollowupPreview from "@/components/ClinicalFollowupPreview";
import MedsCheckProviderPreview from "@/components/MedsCheckProviderPreview";
import RxQueuePreview from "@/components/RxQueuePreview";
import ServiceDetailPreview from "@/components/ServiceDetailPreview";
import InjectionSeriesPreview from "@/components/InjectionSeriesPreview";
import { MagistralReleasedBatch, magistralScreens, type MagistralScreenKey } from "@/components/MagistralScreens";
import MedsCheckRecallPreview from "@/components/MedsCheckRecallPreview";
import AssureAnalyticsPreview from "@/components/AssureAnalyticsPreview";
import StaffCompetencyPreview from "@/components/StaffCompetencyPreview";
import ClinicalFaxPreview from "@/components/ClinicalFaxPreview";
import SopUpdatePreview from "@/components/SopUpdatePreview";
import MedsCheckImportPreview from "@/components/MedsCheckImportPreview";
import PortalProfilePreview from "@/components/PortalProfilePreview";
import { EnterpriseOverview, enterpriseScreens, type EnterpriseScreenKey } from "@/components/EnterpriseScreens";
import HeroPattern from "@/components/HeroPattern";
import LineArt from "@/components/LineArt";
import { changeWave } from "@/components/lineArt/changeWave";
import { valuesWave } from "@/components/lineArt/valuesWave";
import FaqList from "./FaqList";
import FormView from "./FormView";
import { lines, linkEmails } from "./lines";
import RoiCalculator from "./RoiCalculator";
import PricingPage from "./PricingPage";
import type * as T from "./types";
import { imageOf, populated, presentLink } from "./types";
import Icon from "@/components/Icon";

export { lines };

/** Section label: the same star pill as the home page, used by every block heading. */
function Tag({ children }: { children: string }) {
  return <span className={`tag ${b.sectionTag}`}><span aria-hidden="true">★</span>{children}</span>;
}

function Arrow({ tone = "purple" }: { tone?: "purple" | "white" }) {
  const src = tone === "white" ? "/assets/zeenovo-nav-arrow-primary.svg" : "/assets/zeenovo-nav-arrow-outline.svg";
  return <Image data-cta-icon src={src} alt="" aria-hidden="true" className={c.arrow} width={24} height={24} />;
}

/** Page header for utility pages: the hero panel and its texture, without the portrait. */
function PageHeader({ block }: { block: T.HeroBlock }) {
  const primary = presentLink(block.primary);
  const secondary = presentLink(block.secondary);
  const tint = block.tint === "sky" ? b.tintSky : "";
  return <section className={`${s.header} ${b.headerCentered} ${tint}`}>
    <HeroPattern anchor="bottom" className={b.headerPattern} />
    <div className={s.headerCopy}>
      {block.eyebrow && <span className={`tag ${b.sectionTag} ${b.heroEyebrow} ${c.heroEnter}`}><span aria-hidden="true">★</span>{block.eyebrow}</span>}
      <h1 className={c.heroEnter}>{lines(block.title)}</h1>
      <p className={`${c.heroEnter} ${c.heroDescription}`}>{linkEmails(block.description)}</p>
      {primary && <div className={`${c.heroActions} ${c.heroEnter}`}>
        <Link data-cta className={c.primaryButton} href={primary.href}><Arrow tone="white" />{primary.label}</Link>
        {secondary && <Link data-cta className={c.outlineButton} href={secondary.href}><Arrow />{secondary.label}</Link>}
      </div>}
    </div>
  </section>;
}

function Hero({ block }: { block: T.HeroBlock }) {
  const person = imageOf(block.person);
  if (!person) return <PageHeader block={block} />;
  const primary = presentLink(block.primary);
  const secondary = presentLink(block.secondary);
  const extras = block.extras ?? [];
  return <section className={c.hero}>
    {block.backdrop === "lines"
      ? <HeroPattern anchor="bottom" className={b.heroLinesRight} />
      : <>
        <Image className={c.heroWave} src="/assets/clinical/hero-wave.svg" alt="" width={480} height={819} priority />
        <Image className={c.heroEllipse} src="/assets/clinical/hero-ellipse.svg" alt="" width={619} height={619} priority />
      </>}
    <div className={c.heroCopy}>
      {block.eyebrow && <span className={`tag ${b.sectionTag} ${b.heroEyebrow} ${c.heroEnter}`}><span aria-hidden="true">★</span>{block.eyebrow}</span>}
      <h1 className={c.heroEnter}>{lines(block.title)}</h1>
      <p className={`${c.heroEnter} ${c.heroDescription}`}>{linkEmails(block.description)}</p>
      <div className={`${c.heroActions} ${c.heroEnter}`}>
        {primary && <Link data-cta className={c.primaryButton} href={primary.href}><Arrow tone="white" />{primary.label}</Link>}
        {secondary && <Link data-cta className={c.outlineButton} href={secondary.href}><Arrow />{secondary.label}</Link>}
      </div>
    </div>
    <div className={c.heroVisual}>
      {extras.includes("flags") && <ClinicalHeroFlags front />}
      <Image className={c.heroPharmacist} src={person.src} alt={person.alt} width={person.width} height={person.height} sizes="(max-width: 760px) 245px, 424px" priority />
      {extras.includes("timer") && <ClinicalHeroTimer />}
      {extras.includes("badge") && <Image className={c.heroConnectedBadge} src="/assets/clinical/hero-connected-badge.svg" alt="One connected clinical workflow" width={240} height={36} priority />}
    </div>
  </section>;
}

function SolutionHero({ block }: { block: T.SolutionHeroBlock }) {
  const person = imageOf(block.person);
  const secondary = presentLink(block.secondary);
  return <section className={i.hero}>
    <div className={i.heroBackdrop}><Image className={i.heroArt} src="/assets/independent-pharmacies-hero-art.svg" alt="" width={1362} height={819} priority /></div>
    <div className={i.heroCopy}>
      <span className="tag hero-pill"><span aria-hidden="true">★</span>{block.eyebrow}</span>
      <h1>{lines(block.title)}</h1>
      <p className={i.heroDescription}>{linkEmails(block.description)}</p>
      <div className={b.solutionActions}>
        <Link data-cta className={i.primaryButton} href={block.primary.href}><span data-cta-icon aria-hidden="true"><Icon /></span>{block.primary.label}</Link>
        {secondary && <Link data-cta className={`${i.primaryButton} ${b.solutionSecondary}`} href={secondary.href}><span data-cta-icon aria-hidden="true"><Icon /></span>{secondary.label}</Link>}
      </div>
    </div>
    <Image className={i.heroPharmacist} src={person.src} alt={person.alt} width={person.width} height={person.height} priority sizes="(max-width: 760px) 78vw, 390px" />
    <article className={i.liveAssessment}>
      <span>{block.liveCard.label}</span>
      <small>{block.liveCard.chip}</small>
      <strong>{block.liveCard.title}</strong>
      <div>
        <span><Image src="/assets/independent-pharmacies-symptoms.svg" alt="" width={24} height={24} /></span>
        <b>{block.liveCard.itemTitle}</b>
        <small>{block.liveCard.itemText}</small>
      </div>
    </article>
    <article className={i.recordReady}>
      <Image src="/assets/independent-pharmacies-document.svg" alt="" width={26} height={26} />
      <strong>{block.noteCard.title}</strong>
      <span>{block.noteCard.text}</span>
    </article>
  </section>;
}

const tones = [m.intake, m.safety, m.treatment, m.record];

type CardItem = { title: string; text: string; src: string; href?: string | null };
type LinkValue = T.LinkField | null | undefined;

/** Approved capability cards (Minor Ailments "Four jobs handled"). */
function BlockAction({ action: value }: { action?: LinkValue }) {
  const action = presentLink(value);
  if (!action) return null;
  return <div className={b.blockAction}><Link data-cta className={c.primaryButton} href={action.href}><Arrow tone="white" />{action.label}</Link></div>;
}

function CardsView({ eyebrow, title, side, items, action }: { eyebrow: string; title: string; side?: string | null; items: CardItem[]; action?: LinkValue }) {
  // Five cards sit on a six-column grid as 3 + 2, so the second row fills the width instead of leaving a gap.
  const five = items.length === 5;
  const columns = five ? 6 : items.length === 4 ? 4 : items.length === 2 ? 2 : 3;
  return <section className={`${m.capabilities} ${b.cardsSection}`}>
    <div className={`${m.sectionInner} ${b.rail}`}>
      <ScrollFade as="div" className={`${m.sectionHeading} ${b.blockHead}`}>
        <div><Tag>{eyebrow}</Tag><h2>{lines(title)}</h2></div>
        {side && <p>{linkEmails(side)}</p>}
      </ScrollFade>
      <div className={`${m.capabilityGrid} ${b.cardGrid}`} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {items.map((item, index) => {
          const content = <>
            <span className={m.capabilityNumber}>{String(index + 1).padStart(2, "0")}</span>
            <span className={b.cardIcon}><Image src={item.src} alt="" width={40} height={40} /></span>
            <div><h3>{item.title}</h3><p>{linkEmails(item.text)}</p></div>
          </>;
          const className = `${m.capabilityCard} ${tones[index % tones.length]} ${b.cardAuto} ${five ? (index < 3 ? b.span2 : b.span3) : ""}`;
          return item.href
            ? <ScrollFade as="a" href={item.href} className={className} delay={(index % columns) * 60} responsiveDelay key={item.title}>{content}</ScrollFade>
            : <ScrollFade as="article" className={className} delay={(index % columns) * 60} responsiveDelay key={item.title}>{content}</ScrollFade>;
        })}
      </div>
      <BlockAction action={action} />
    </div>
  </section>;
}

function Cards({ block }: { block: T.CardsBlock }) {
  return <CardsView eyebrow={block.eyebrow} title={block.title} side={block.side} action={block.action} items={block.items.map((item) => ({ ...item, src: icons[item.icon] }))} />;
}

function Reality({ block }: { block: T.RealityBlock }) {
  return <section className={i.reality}>
    <div className={`${i.sectionRail} ${b.rail}`}>
      <div className={i.realityHeading}>
        <div><p>{block.eyebrow}</p><h2>{lines(block.title)}</h2></div>
        <p>{linkEmails(block.side)}</p>
      </div>
      <div className={i.realityCards}>
        {block.items.map((item, index) => <article key={item.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <Image src="/assets/independent-pharmacies-quote.svg" alt="" width={79} height={64} />
          <div><h3>{item.title}</h3><p>{linkEmails(item.text)}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}

function FeatureRows({ rows, purple = false }: { rows: T.FeaturesBlock["rows"]; purple?: boolean }) {
  return <>{rows.map((row) => <div className={c.featureRow} key={row.title}>
    <span className={`${c.featureIcon} ${purple ? b.featureIconPurple : ""}`}><Image src={icons[row.icon]} alt="" width={39} height={39} /></span>
    <span><strong>{row.title}</strong><small>{linkEmails(row.text)}</small></span>
  </div>)}</>;
}

const voiceLabel = "Voice booking on a phone";

function Features({ block }: { block: T.FeaturesBlock }) {
  const visual = imageOf(block.art);
  const link = presentLink(block.link);
  if (block.variant === "followup") {
    return <section className={`${c.followup} ${b.leadFollowup}`}>
      <div className={c.followupInner}>
        {block.ui === "followup"
          ? <div className={c.followupVisual}><div className={c.followupPreview}><ClinicalFollowupPreview /></div></div>
          : block.ui === "recall" || block.ui === "patientProfile" || block.ui === "networkPrivacy" || block.ui === "injectionSeries" || block.ui === "magistralRelease"
          ? <div className={`${c.followupVisual} ${block.ui === "recall" || block.ui === "injectionSeries" || block.ui === "networkPrivacy" ? b.followupWide : ""}`}><div className={b.appGlass}>{block.ui === "recall" ? <MedsCheckRecallPreview /> : block.ui === "patientProfile" ? <PortalProfilePreview /> : block.ui === "injectionSeries" ? <InjectionSeriesPreview /> : block.ui === "magistralRelease" ? <MagistralReleasedBatch /> : <EnterpriseOverview />}</div></div>
          : block.ui === "voicePhone"
          ? <div className={`${c.followupVisual} ${b.voiceVisual}`}><VoicePhoneArt label={voiceLabel} tone="dark" /></div>
          : visual && <div className={c.followupVisual}><Image src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} /></div>}
        <ScrollFade as="div" className={c.followupCopy} delay={60} responsiveDelay>
          <p className={c.eyebrow}>{block.eyebrow}</p>
          <h2>{lines(block.title)}</h2>
          <p className={c.followupDescription}>{linkEmails(block.description)}</p>
          <div className={c.followupFeatures}><FeatureRows rows={block.rows} purple={block.ui === "voicePhone"} /></div>
          {link && <Link className={`${s.textLink} ${b.featureLink}`} href={link.href}><Icon size={18} />{link.label}</Link>}
        </ScrollFade>
      </div>
    </section>;
  }
  return <section className={`${c.workflow} ${block.reverse ? b.workflowReverse : block.ui ? b.workflowHalf : ""}`}>
    <div className={`${c.workflowPatterns} ${b.wfPatterns}`} aria-hidden="true">
      <Image className={c.workflowLines} src="/assets/clinical/workflow-lines.svg" alt="" width={939.707} height={757.707} />
      <Image className={c.workflowBottomLines} src="/assets/clinical/workflow-lines.svg" alt="" width={939.707} height={757.707} />
    </div>
    <div className={c.workflowInner}>
      <ScrollFade as="div" className={`${c.workflowCopy} ${b.alignCopy} ${b.wfCopy}`}>
        <p className={c.eyebrow}>{block.eyebrow}</p>
        <h2>{lines(block.title)}</h2>
        <p className={c.workflowDescription}>{linkEmails(block.description)}</p>
        <div className={c.workflowFeatures}><FeatureRows rows={block.rows} /></div>
        {link && <Link className={`${s.textLink} ${b.featureLink}`} href={link.href}><Icon size={18} />{link.label}</Link>}
      </ScrollFade>
      <div className={`${c.workflowArt} ${b.wfArt}`}>
        <div className={`${c.workflowForm} ${b.wfForm} ${block.ui ? b.workflowUi : ""} ${block.ui === "sites" ? b.workflowSites : ""} ${block.ui === "central" ? b.workflowCentral : ""} ${block.ui === "sites" || block.ui === "central" || block.ui === "appointments" || block.ui === "physician" || block.ui === "assureFilters" || block.ui === "staffCompetency" || block.ui === "sopUpdate" || block.ui === "medsImport" || block.ui === "rxQueue" || block.ui === "serviceDetail" || block.ui === "enterpriseOverview" ? b.workflowWide : ""}`}>
          {block.ui === "sites" ? <SitesPreview plain /> : block.ui === "appointments" ? <AppointmentsPreview /> : block.ui === "physician" ? <MedsCheckProviderPreview /> : block.ui === "assureFilters" ? <AssureAnalyticsPreview /> : block.ui === "staffCompetency" ? <StaffCompetencyPreview /> : block.ui === "clinicalFax" ? <ClinicalFaxPreview /> : block.ui === "sopUpdate" ? <SopUpdatePreview /> : block.ui === "medsImport" ? <MedsCheckImportPreview /> : block.ui === "rxQueue" ? <RxQueuePreview /> : block.ui === "serviceDetail" ? <ServiceDetailPreview /> : block.ui === "central" ? <CentralPreview plain /> : block.ui === "enterpriseOverview" ? <EnterpriseOverview /> : visual && <Image src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} style={{ width: "100%", height: "auto" }} />}
        </div>
      </div>
    </div>
  </section>;
}

const patientChipIcons = ["chipRelationship", "chipFollowup", "chipDose", "chipAutofill"] as const;
const documentChipIcons = ["chipDocument", "chipEfax", "chipStorage", "chipAudit"] as const;

function TwoCard({ block }: { block: T.TwoCardBlock }) {
  return <section className={`${c.afterAssessment} ${b.twoCardSection}`}>
    <div className={`${c.sectionInner} ${b.rail}`}>
      <ScrollFade as="div"><p className={c.eyebrow}>{block.eyebrow}</p><h2>{lines(block.title)}</h2></ScrollFade>
      <div className={c.assessmentCards}>
        <ScrollFade as="article" className={`${c.patientCard} ${b.twoCardItem}`}>
          <h3>{block.left.title}</h3><p>{block.left.text}</p>
          <ul>{block.left.chips.map((chip, index) => <li key={chip}><i><Image src={icons[patientChipIcons[index % 4]]} alt="" width={17} height={17} /></i>{chip}</li>)}</ul>
        </ScrollFade>
        <ScrollFade as="article" className={`${c.documentationCard} ${b.twoCardItem}`} delay={60} responsiveDelay>
          <h3>{block.right.title}</h3><p>{block.right.text}</p>
          <div className={c.documentFeatures}>{block.right.chips.map((chip, index) => <div key={chip}><i><Image src={icons[documentChipIcons[index % 4]]} alt="" width={17} height={17} /></i><strong>{chip}</strong></div>)}</div>
        </ScrollFade>
      </div>
    </div>
  </section>;
}

function Wave({ block }: { block: T.WaveBlock }) {
  return <section className={`${i.changes} ${b.waveSection}`}>
    <div className={`${i.changesHeading} ${b.waveHead}`}>
      <Tag>{block.tag}</Tag>
      <h2>{lines(block.title)}</h2>
      {block.description && <p>{linkEmails(block.description)}</p>}
    </div>
    {block.items.length === 5
      // Five items use the home "Built Around Pharmacy Practice" strip: one icon in each of its five loops, labels
      // alternating above and below.
      ? <div className={b.fiveTrack}>
        <LineArt art={valuesWave} className={b.fiveArt} />
        <div className={b.fiveList}>{block.items.map((item) => <div key={item.label}>
          <Image src={icons[item.icon]} alt="" width={50} height={50} />
          <h3>{item.label}</h3>
        </div>)}</div>
      </div>
      : <div className={`${i.changeTrack} ${b.waveTrack}`} style={{ gridTemplateColumns: `repeat(${block.items.length}, 1fr)` }}>
      <LineArt art={changeWave} className={`${i.changeArt} ${b.waveArt}`} />
      {block.items.map((item) => <article key={item.label}>
        <Image className={i.changeIcon} src={icons[item.icon]} alt="" width={50} height={50} />
        <h3>{item.label}</h3>
      </article>)}
    </div>}
  </section>;
}

/** Approved step cards (Independent Pharmacies "A better week"). */
function StepsView({ eyebrow, title, side, items, action }: { eyebrow: string; title: string; side?: string | null; items: CardItem[]; action?: LinkValue }) {
  return <section className={`${i.betterWeek} ${b.stepsSection}`}>
    <div className={`${i.sectionRail} ${b.rail}`}>
      <div className={`${i.weekHeading} ${b.blockHead}`}>
        <div><Tag>{eyebrow}</Tag><h2>{lines(title)}</h2></div>
        {side && <p>{linkEmails(side)}</p>}
      </div>
      <div className={`${i.weekCards} ${b.stepGrid}`} style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
        {items.map((item, index) => <article key={item.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div className={i.weekIcon}><Image src={item.src} alt="" width={50} height={50} /></div>
          <div><h3>{item.title}</h3><p>{linkEmails(item.text)}</p></div>
        </article>)}
      </div>
      <BlockAction action={action} />
    </div>
  </section>;
}

function Steps({ block }: { block: T.StepsBlock }) {
  return <StepsView eyebrow={block.eyebrow} title={block.title} side={block.side} action={block.action} items={block.items.map((item) => ({ ...item, src: icons[item.icon] }))} />;
}

type Feature = Pick<T.Feature, "id" | "screen" | "title" | "text" | "icon">;

function SectionHead({ eyebrow, title, side }: { eyebrow: string; title: string; side?: string | null }) {
  return <ScrollFade as="div" className={`${s.head} ${b.blockHead}`}>
    <div><Tag>{eyebrow}</Tag><h2>{lines(title)}</h2></div>
    {side && <p>{linkEmails(side)}</p>}
  </ScrollFade>;
}

/** Bento grid: every card shows the screen it describes (SceneBento, screens in sceneScreens.tsx). Takes 4 to 7
    features; the first is the purple lead card. */
function FeatureBento({ block, features }: { block: T.FeatureIndexBlock; features: Feature[] }) {
  return <section className={s.section}>
    <div className={b.rail}>
      <SectionHead eyebrow={block.eyebrow} title={block.title} side={block.side} />
      <SceneBento label={block.groups[0].title} features={features.map((feature) => ({ id: String(feature.id), screen: feature.screen, title: feature.title, text: feature.text }))} />
    </div>
  </section>;
}

function renderScreen(key: MagistralScreenKey | EnterpriseScreenKey) {
  const Screen = key in enterpriseScreens ? enterpriseScreens[key as EnterpriseScreenKey] : magistralScreens[key as MagistralScreenKey];
  return <Screen />;
}

function FeatureIndex({ block }: { block: T.FeatureIndexBlock }) {
  const wording = new Map(block.wording?.map((entry) => [populated(entry.feature).id, entry.text]));
  const groups = block.groups.map((group) => ({
    title: group.title,
    text: group.text ?? undefined,
    screen: group.screen,
    items: group.features.map((value): Feature => {
      const feature = populated(value);
      return { ...feature, text: wording.get(feature.id) ?? feature.text };
    }),
  }));
  if (groups.length === 1) return <FeatureBento block={block} features={groups[0].items} />;
  const showcaseGroups = groups.map(({ screen, ...group }) => ({ ...group, screen: screen && renderScreen(screen), items: group.items.map((feature) => ({ title: feature.title, text: feature.text, src: tileIcons[feature.icon] })) }));
  const half = Math.ceil(showcaseGroups.length / 2);
  return <section className={s.section}>
    <div className={b.rail}>
      <SectionHead eyebrow={block.eyebrow} title={block.title} side={block.side} />
      {block.split ? <>
        <RoleShowcase groups={showcaseGroups.slice(0, half)} feature />
        {block.second?.eyebrow && block.second.title && <div className={b.secondHead}><SectionHead eyebrow={block.second.eyebrow} title={block.second.title} side={block.second.side} /></div>}
        <RoleShowcase groups={showcaseGroups.slice(half)} reverse feature />
      </> : <RoleShowcase groups={showcaseGroups} feature />}
    </div>
  </section>;
}

const calloutTones = { aqua: s.toneAqua, lavender: s.toneLavender, mint: s.toneMint, peach: s.tonePeach } as const;

/** The approved "Included with every plan" panel, as a standalone note between sections. */
function Callout({ block }: { block: T.CalloutBlock }) {
  const action = presentLink(block.action);
  return <section className={`${s.section} ${s.calloutSection}`}>
    <div className={b.rail}>
      <ScrollFade as="div" className={`${s.included} ${s.callout} ${calloutTones[block.tone ?? "aqua"]}`}>
        <Image className={s.includedWave} src="/assets/clinical/booking-wave.svg" alt="" width={684} height={246} />
        <p className={s.eyebrow}>{block.eyebrow}</p>
        <h2>{lines(block.title)}</h2>
        <p>{linkEmails(block.text)}</p>
        {block.chips?.length ? <div className={s.pills}>{block.chips.map((chip) => <span className={s.pill} key={chip}><i aria-hidden="true" />{chip}</span>)}</div> : null}
        {action && <Link className={s.textLink} href={action.href}><Icon size={18} />{action.label}</Link>}
      </ScrollFade>
    </div>
  </section>;
}

/** FAQ accordion beside its heading. The first question starts open. */
function Faq({ block }: { block: T.FaqBlock }) {
  return <section className={`${s.section} ${s.surface}`}>
    <div className={`${b.rail} ${s.faq}`}>
      <ScrollFade as="div" className={s.faqIntro}>
        <Tag>{block.eyebrow}</Tag>
        <h2>{lines(block.title)}</h2>
        <p>{block.prompt}</p>
        <Link data-cta className={`${c.outlineButton} ${b.faqButton}`} href={block.contact.href}><Arrow />{block.contact.label}</Link>
      </ScrollFade>
      <FaqList items={block.items} />
    </div>
  </section>;
}

/** The pricing page (PricingPage), with the add-ons' app screens rendered here on the server. */
function Pricing({ block }: { block: T.PricingBlock }) {
  return <PricingPage block={block} visuals={{ magistral: <MagistralReleasedBatch />, portal: <PortalProfilePreview />, enterprise: <EnterpriseOverview /> }} />;
}

/** The approved home results counters. */
function Facts({ block }: { block: T.FactsBlock }) {
  return <section className="stats" aria-label="ZeeNovo in numbers">{block.items.map((item) => <div key={item.label}><b>{item.value}</b><span>{item.label}</span></div>)}</section>;
}

/** Blog, case study, guide and changelog lists. */
function List({ block }: { block: T.ListBlock }) {
  return <section className={s.section}>
    <div className={b.rail}>
      <SectionHead eyebrow={block.eyebrow} title={block.title} />
      <ArticleGrid filters={block.filters?.length ? block.filters : undefined} items={block.items} empty={block.empty ?? undefined} />
    </div>
  </section>;
}

/** Long-form legal text with a contents list that stays in view. */
function Legal({ block }: { block: T.LegalBlock }) {
  return <section className={s.section}>
    <div className={`${b.rail} ${s.legal}`}>
      <nav className={s.toc} aria-label="On this page">
        <p className={s.eyebrow}>On this page</p>
        <ol>{block.sections.map((section, index) => <li key={section.title}><a href={`#section-${index + 1}`}>{section.title}</a></li>)}</ol>
      </nav>
      <div className={s.prose}>
        {block.updated && <p className={s.updated}>Last updated: {block.updated}</p>}
        <p className={s.intro}>{linkEmails(block.intro)}</p>
        {block.summary?.length ? <div className={s.summary}><strong>In plain language</strong><ul>{block.summary.map((line) => <li key={line}>{line}</li>)}</ul></div> : null}
        {block.sections.map((section, index) => <section id={`section-${index + 1}`} key={section.title}>
          <h2>{index + 1}. {section.title}</h2>
          <p className={section.body ? undefined : s.pending}>{section.body ? linkEmails(section.body) : "This section will be supplied by ZeeNovo\u2019s legal counsel."}</p>
        </section>)}
        {block.note && <p className={s.note}>{block.note}</p>}
      </div>
    </div>
  </section>;
}

/** Heading and description on the left; on the right, one panel holding a card per item (icon, title, text). */
function Compare({ block }: { block: T.CompareBlock }) {
  return <section className={s.section}>
    <div className={`${b.rail} ${b.compare}`}>
      <ScrollFade as="div" className={b.compareIntro}>
        <Tag>{block.eyebrow}</Tag>
        <h2>{lines(block.title)}</h2>
        {block.description && <p>{linkEmails(block.description)}</p>}
      </ScrollFade>
      <ScrollFade as="div" className={b.comparePanel}>
        {block.items.map((item) => <article className={b.compareItem} key={item.title}>
          <span className={b.compareIcon}><Image src={tileIcons[item.icon]} alt="" width={22} height={22} /></span>
          <div><h3>{item.title}</h3><p>{linkEmails(item.text)}</p></div>
        </article>)}
      </ScrollFade>
    </div>
  </section>;
}

function Table({ block }: { block: T.TableBlock }) {
  return <section className={s.section}>
    <div className={b.rail}>
      <SectionHead eyebrow={block.eyebrow} title={block.title} />
      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead><tr>{block.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{block.rows.map((row) => <tr key={row.id ?? row.cells.join("|")}>{row.cells.map((cell, index) => <td key={index} data-label={block.columns[index]}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {block.note && <p className={s.tableNote}>{block.note}</p>}
    </div>
  </section>;
}

/** One card per assessor question: the product chip, the question, and where the evidence lives. */
function Evidence({ block }: { block: T.EvidenceBlock }) {
  return <section className={s.section}>
    <div className={b.rail}>
      <SectionHead eyebrow={block.eyebrow} title={block.title} side={block.side} />
      <div className={b.evidenceGrid}>
        {block.items.map((item) => <article key={item.question} className={b.evidenceCard}>
          <span className={`${b.evidenceChip} ${b[`evidence${item.product}`]}`}>{item.product}</span>
          <h3>{item.question}</h3>
          <p><small>Where it lives</small>{item.answer}</p>
        </article>)}
      </div>
      {block.note && <p className={s.tableNote}>{block.note}</p>}
    </div>
  </section>;
}

/** One card per job: the job and what it involves, then separate tools against ZeeNovo. An odd last card spans the
    row. */
function Versus({ block }: { block: T.VersusBlock }) {
  return <section className={s.section}>
    <div className={b.rail}>
      <SectionHead eyebrow={block.eyebrow} title={block.title} side={block.side} />
      <div className={b.versusGrid}>
        {block.items.map((item) => <article key={item.title} className={b.versusCard}>
          <h3>{item.title}</h3>
          <p>{linkEmails(item.text)}</p>
          <div className={b.versusRows}>
            <div className={b.versusBefore}>
              <span className={b.versusMark} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17" /></svg></span>
              <div><small>Separate tools</small>{item.before}</div>
            </div>
            <div className={b.versusAfter}>
              <span className={b.versusMark} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></span>
              <div><small>ZeeNovo</small>{item.after}</div>
            </div>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

/** Forms sit in the approved Clinical workflow section: copy on the left, the purple panel with the glass frame on the right. */
function FormSection({ block, pageId }: { block: T.FormBlock; pageId: number }) {
  return <section className={`${c.workflow} ${b.panelSection}`}>
    <div className={c.workflowPatterns} aria-hidden="true">
      <Image className={c.workflowLines} src="/assets/clinical/workflow-lines.svg" alt="" width={939.707} height={757.707} />
      <Image className={c.workflowBottomLines} src="/assets/clinical/workflow-lines.svg" alt="" width={939.707} height={757.707} />
    </div>
    <div className={`${c.workflowInner} ${b.panelInner}`}>
      <ScrollFade as="div" className={`${c.workflowCopy} ${b.panelCopy}`}>
        <p className={c.eyebrow}>{block.eyebrow}</p>
        <h2>{lines(block.title)}</h2>
        <p className={c.workflowDescription}>{linkEmails(block.description)}</p>
        {block.contacts && <Contacts items={block.contacts} />}
      </ScrollFade>
      <div className={`${c.workflowArt} ${b.panelArt}`}>
        <div className={`${c.workflowForm} ${b.panelFrame}`}><FormView block={block} pageId={pageId} /></div>
      </div>
    </div>
  </section>;
}

const contactIcons = {
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 2-9 6-9-6",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2",
  help: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-2.5 7a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 17h.01",
} as const;

function Contacts({ items }: { items: NonNullable<T.FormBlock["contacts"]> }) {
  if (!items.length) return null;
  return <ul className={fh.contacts}>{items.map((item) => <li key={item.title}>
    <span className={fh.contactIcon}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={contactIcons[item.icon]} /></svg></span>
    <span><strong>{item.title}</strong><small>{item.href ? <a href={item.href}>{item.text}</a> : linkEmails(item.text)}</small></span>
  </li>)}</ul>;
}

/** Contact and Book a Demo open with the form: the header panel and its line artwork, the heading, description and
    contact details on the left, and the form on the right. */
function FormHero({ block, pageId }: { block: T.FormBlock; pageId: number }) {
  return <section className={fh.hero}>
    <HeroPattern anchor="bottom" className={`${b.headerPattern} ${fh.pattern}`} />
    <div className={fh.inner}>
      <div className={`${fh.copy} ${c.heroEnter}`}>
        <h1>{lines(block.title)}</h1>
        <p className={fh.description}>{linkEmails(block.description)}</p>
        {block.contacts && <Contacts items={block.contacts} />}
      </div>
      <div className={`${fh.formWrap} ${c.heroEnter}`}><FormView block={block} pageId={pageId} /></div>
    </div>
  </section>;
}

export const sectionRenderers: T.Renderers<T.SectionBlockType> = {
  hero: (block) => <Hero block={block} />,
  solutionHero: (block) => <SolutionHero block={block} />,
  cards: (block) => <Cards block={block} />,
  reality: (block) => <Reality block={block} />,
  features: (block) => <Features block={block} />,
  twoCard: (block) => <TwoCard block={block} />,
  wave: (block) => <Wave block={block} />,
  steps: (block) => <Steps block={block} />,
  productsGrid: (block) => <HomeProductCards block={block} />,
  cta: (block, { index }) => <div className={c.ctaWrap}><FinalCta animated id={`cta-${index}`} variant="clinical" eyebrow={block.eyebrow} heading={lines(block.title)} text={block.text ?? undefined} actionLabel={block.action.label} actionHref={block.action.href} /></div>,
  callout: (block) => <Callout block={block} />,
  faq: (block) => <Faq block={block} />,
  pricing: (block) => <Pricing block={block} />,
  facts: (block) => <Facts block={block} />,
  form: (block, { pageId }) => block.hero ? <FormHero block={block} pageId={pageId} /> : <FormSection block={block} pageId={pageId} />,
  list: (block) => <List block={block} />,
  journal: (block) => <JournalIndex title={block.title} description={block.description} filters={block.filters?.length ? block.filters : undefined} items={block.items} empty={block.empty ?? undefined} />,
  legal: (block) => <Legal block={block} />,
  document: (block) => <DocumentView block={block} />,
  table: (block) => <Table block={block} />,
  versus: (block) => <Versus block={block} />,
  evidence: (block) => <Evidence block={block} />,
  compare: (block) => <Compare block={block} />,
  featureIndex: (block) => <FeatureIndex block={block} />,
  roi: (block) => <RoiCalculator block={block} />,
};
