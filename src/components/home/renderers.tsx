import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/lib/assets";
import FinalCta from "@/components/FinalCta";
import ResultsCounters from "@/components/ResultsCounters";
import HeroPattern from "@/components/HeroPattern";
import LineArt from "@/components/LineArt";
import { valuesWave } from "@/components/lineArt/valuesWave";
import { philosophyLines } from "@/components/lineArt/philosophyLines";
import ScrollFade from "@/components/ScrollFade";
import RevealSequence from "@/components/RevealSequence";
import RoleShowcase from "@/components/RoleShowcase";
import { icons, tileIcons } from "@/components/blocks/media";
import { lines, paragraphLines } from "@/components/blocks/lines";
import { HeroMenuPreview, HeroRevenuePreview } from "@/components/HeroVisuals";
import { PoctScene, FormsScene } from "@/components/ServiceScenes";
import { AssignSopScene, TeamAssessmentScene, SafetyScoreScene } from "@/components/AssureProgramScenes";
import { TreatmentPreview, AppointmentPreview, PatientFlagsPreview, ReportingTimerPreview, AnalyticsPreview, NationalReportingPreview } from "@/components/ProductUiPreviews";
import Icon, { ArrowLabel } from "@/components/Icon";
import { imageOf, type AreaBlockType, type Link, type Media, type Renderers } from "@/components/blocks/types";
import type * as T from "@/components/blocks/types";

function Arrow({ light = false }: { light?: boolean }) {
  return <span data-cta-icon aria-hidden="true" className={light ? "arrow arrow-light" : "arrow"}><Icon /></span>;
}

function Button({ action, light = false, className = "" }: { action: Link; light?: boolean; className?: string }) {
  return (
    <a data-cta className={`${light ? "button button-light" : "button"} ${className}`} href={action.href}>
      <Arrow light={light} />
      <span>{action.label}</span>
    </a>
  );
}

function SmallButton({ action }: { action: Link }) {
  return <a data-cta className="small-button" href={action.href}><Arrow /> {action.label}</a>;
}

function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={dark ? "tag tag-dark" : "tag"}><span aria-hidden="true">★</span>{children}</span>;
}

const coverSizes = "(max-width: 760px) 100vw, 50vw";

function Cover({ media }: { media: number | Media }) {
  const photo = imageOf(media);
  return <Image src={photo.src} alt={photo.alt} fill sizes={coverSizes} />;
}

function Hero({ block }: { block: T.HomeHeroBlock }) {
  const photo = imageOf(block.photo);
  return (
    <section className="hero" id="top">
      <Image className="hero-background" src={asset.heroBackground} alt="" width={1406} height={819} priority />
      <HeroPattern />
      <div className="social-proof hero-enter hero-enter-count">
        <span className="avatars">
          {block.avatars.map((media) => {
            const avatar = imageOf(media);
            return <Image key={avatar.src} src={avatar.src} alt="" width={37} height={37} />;
          })}
          <Image src={asset.heroStar} alt="" width={37} height={37} />
        </span>
        <span>{block.proof}</span>
      </div>
      <div className="hero-content">
        <h1 className="hero-enter hero-enter-heading">{lines(block.title)}<br />{" "}<strong>{block.highlight}</strong></h1>
        <p className="hero-enter hero-enter-description">{block.description}</p>
        <Button className="hero-enter hero-enter-cta" action={block.action} />
      </div>
      <HeroMenuPreview />
      <HeroRevenuePreview />
      <div className="hero-nurse"><Image src={photo.src} alt={photo.alt} fill priority unoptimized sizes={coverSizes} /></div>
    </section>
  );
}

const tickerCopies = [false, true, true, true];

function Logos({ block }: { block: T.HomeLogosBlock }) {
  const logos = block.logos.map((media) => imageOf(media));
  return (
    <section className="trusted" aria-label="Trusted pharmacies">
      <p>{block.title}</p>
      <div className="logo-strip">
        <div className="logo-ticker-track">
          {tickerCopies.map((duplicate, copy) => (
            <div className="logo-ticker-group" aria-hidden={duplicate || undefined} key={copy}>
              {logos.map((logo) => (
                <div className="partner-logo" key={logo.src}>
                  <Image src={logo.src} alt={duplicate ? "" : logo.alt} fill sizes="(max-width: 760px) 220px, 260px" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Values({ block }: { block: T.HomeValuesBlock }) {
  return <section className="values" id="why-zeenovo">
    <Tag>{block.eyebrow}</Tag>
    <h2>{lines(block.title)}</h2>
    <div className="values-track">
      <LineArt art={valuesWave} className="values-wave" />
      <div className="values-list">{block.items.map((item, index) => <ScrollFade as="div" key={item.label} distance={12} duration={450} delay={index * 60} responsiveDelay>
        <p>{item.label}</p>
        <Image src={icons[item.icon]} alt="" width={50} height={50} />
      </ScrollFade>)}</div>
    </div>
  </section>;
}

function Roles({ block }: { block: T.HomeRolesBlock }) {
  const groups = block.roles.map((role) => ({ title: role.title, text: role.text, items: role.items.map((item) => ({ title: item.title, text: item.text, src: tileIcons[item.icon] })) }));
  return <section className="section day-with" id="every-role">
    <Tag>{block.eyebrow}</Tag>
    <ScrollFade as="h2">{lines(block.title)}</ScrollFade>
    <ScrollFade as="p" className="day-with-lede">{block.description}</ScrollFade>
    <RoleShowcase groups={groups} />
  </section>;
}

function CardCopy({ card, children }: { card: { title: string; text: string }; children?: ReactNode }) {
  return <div className="feature-copy"><h3>{paragraphLines(card.title)}</h3><p>{paragraphLines(card.text)}</p>{children}</div>;
}

function FeatureActions({ card }: { card: T.HomeClinicalBlock["testing"] }) {
  return <div className="feature-actions"><SmallButton action={card.action} />{card.status && <span className="tag feature-status">{card.status}</span>}</div>;
}

function Clinical({ block }: { block: T.HomeClinicalBlock }) {
  return <section className="section features" id="solutions">
    <Tag>{block.eyebrow}</Tag>
    <ScrollFade as="h2">{lines(block.title)}</ScrollFade>
    <div className="feature-grid">
      <ScrollFade as="article" className="feature-card feature-treatment">
        <Image className="feature-circle treatment-circle" src={asset.featureCircle} alt="" width={874} height={760} />
        <CardCopy card={block.screening} />
        <TreatmentPreview />
      </ScrollFade>
      <ScrollFade as="article" className="feature-card feature-provinces">
        <CardCopy card={block.provinces} />
        <ul>{block.provinces.provinces.map((province) => <li key={province}><Arrow />{province}</li>)}</ul>
        <Image className="canada-map" src={asset.mapIcon} alt="" width={423} height={411} />
      </ScrollFade>
      <ScrollFade as="article" className="feature-card feature-appointments">
        <CardCopy card={block.intake} />
        <SmallButton action={block.intake.action} />
        <AppointmentPreview animated />
      </ScrollFade>
      <ScrollFade as="article" className="feature-card feature-flags">
        <Image className="feature-circle flags-circle" src={asset.featureCircle} alt="" width={874} height={760} />
        <CardCopy card={block.flags} />
        <PatientFlagsPreview />
      </ScrollFade>
      <ScrollFade as="article" className="feature-card feature-poct">
        <CardCopy card={block.testing}><FeatureActions card={block.testing} /></CardCopy>
        <PoctScene />
      </ScrollFade>
      <ScrollFade as="article" className="feature-card feature-forms">
        <CardCopy card={block.forms}><FeatureActions card={block.forms} /></CardCopy>
        <FormsScene />
      </ScrollFade>
    </div>
  </section>;
}

function Services({ block }: { block: T.HomeServicesBlock }) {
  return <section className="section services" id="services">
    <Tag>{block.eyebrow}</Tag>
    <ScrollFade as="h2">{lines(block.title)}</ScrollFade>
    <div className="service-grid">{block.items.map((item) => <ScrollFade as="a" href={item.href} key={item.title}>
      <div className="service-photo"><Cover media={item.photo} /></div>
      <b><ArrowLabel text={item.title} /></b>
    </ScrollFade>)}</div>
  </section>;
}

function Philosophy({ block }: { block: T.HomePhilosophyBlock }) {
  return <section className="philosophy-band">
    <div className="philosophy">
      <Tag dark>{block.eyebrow}</Tag>
      <RevealSequence as="h2">
        {block.phrases.map((phrase, index) => <Fragment key={index}><span data-reveal="rise" style={index ? { "--sequence-delay": `${index * 80}ms` } as CSSProperties : undefined}>{phrase}</span>{" "}</Fragment>)}
        <span data-reveal="rise" style={{ "--sequence-delay": `${block.phrases.length * 80}ms` } as CSSProperties}><strong>{block.highlight}</strong></span>
      </RevealSequence>
      <ScrollFade as="div" className="philosophy-bottom" distance={12} duration={450} delay={240}>
        <p>{paragraphLines(block.text)}</p>
        <Button light action={block.action} />
      </ScrollFade>
      <LineArt art={philosophyLines} className="philosophy-wave" />
    </div>
  </section>;
}

function Care({ block }: { block: T.HomeCareBlock }) {
  const photo = imageOf(block.photo);
  return <ScrollFade as="section" className="care-banner">
    <Image className="care-background" src={photo.src} alt={photo.alt} width={1204} height={602} />
    <Image className="care-overlay" src={asset.careOverlay} alt="" width={875} height={708} />
    <div className="care-label eye"><span className="care-label-icon"><Image src={asset.careEyeIcon} alt="" width={27} height={20} /></span>{block.eyeLabel}</div>
    <div className="care-label bee"><span className="care-label-icon"><Image src={asset.careBeeIcon} alt="" width={23} height={23} /></span>{block.biteLabel}</div>
    <div className="care-copy">
      <h2>{lines(block.title)}</h2>
      <p>{block.text}</p>
      <Button action={block.action} />
    </div>
  </ScrollFade>;
}

function ReportCopy({ card }: { card: { title: string; text: string } }) {
  return <><h3>{paragraphLines(card.title)}</h3><p>{paragraphLines(card.text)}</p></>;
}

function Safety({ block }: { block: T.HomeSafetyBlock }) {
  return <section className="section reporting" id="reporting">
    <Tag>{block.eyebrow}</Tag>
    <ScrollFade as="h2">{lines(block.title)}</ScrollFade>
    <div className="report-grid">
      <ScrollFade as="article" className="report-card fast"><ReportCopy card={block.incidents} /><ReportingTimerPreview /></ScrollFade>
      <ScrollFade as="article" className="report-card analytics"><ReportCopy card={block.cqi} /><AnalyticsPreview animated /></ScrollFade>
      <ScrollFade as="article" className="report-card team">
        <ReportCopy card={block.sops} />
        <Button action={block.sops.action} />
        <Image className="team-wave" src={asset.reportingWave} alt="" width={787} height={181} />
        <div className="team-photo"><Cover media={block.sops.photo} /></div>
      </ScrollFade>
      <ScrollFade as="article" className="report-card nidr"><ReportCopy card={block.ismp} /><div className="nidr-logo"><NationalReportingPreview /></div></ScrollFade>
    </div>
    <div className="report-grid-more">
      <ScrollFade as="article" className="report-card program-card program-assign"><ReportCopy card={block.assign} /><AssignSopScene /></ScrollFade>
      <ScrollFade as="article" className="report-card program-card program-team" delay={60} responsiveDelay><ReportCopy card={block.assessments} /><TeamAssessmentScene /></ScrollFade>
      <ScrollFade as="article" className="report-card program-card program-score" delay={120} responsiveDelay><ReportCopy card={block.selfAssessment} /><SafetyScoreScene /></ScrollFade>
    </div>
  </section>;
}

function Testimonials({ block }: { block: T.HomeTestimonialsBlock }) {
  return <section className="testimonials">
    <div className="section">
      <Tag>{block.eyebrow}</Tag>
      <ScrollFade as="h2">{lines(block.title)}</ScrollFade>
      <div className="testimonial-grid">{block.items.map((item, index) => <ScrollFade as="article" key={item.name} className={index % 2 ? "testimonial purple" : "testimonial"}>
        <div><span>★★★★★</span><p>{item.quote}</p><b>{item.name}</b><small>{item.role}</small></div>
        <div className="testimonial-photo"><Cover media={item.photo} /></div>
      </ScrollFade>)}</div>
    </div>
  </section>;
}

export const homeRenderers: Renderers<AreaBlockType<"home">> = {
  homeHero: (block) => <Hero block={block} />,
  homeLogos: (block) => <Logos block={block} />,
  homeResults: (block) => <ResultsCounters results={block.results} />,
  homeValues: (block) => <Values block={block} />,
  homeRoles: (block) => <Roles block={block} />,
  homeClinical: (block) => <Clinical block={block} />,
  homeServices: (block) => <Services block={block} />,
  homePhilosophy: (block) => <Philosophy block={block} />,
  homeCare: (block) => <Care block={block} />,
  homeSafety: (block) => <Safety block={block} />,
  homeTestimonials: (block) => <Testimonials block={block} />,
  homeCta: (block) => <FinalCta animated eyebrow={block.eyebrow} heading={lines(block.title)} actionLabel={block.action.label} actionHref={block.action.href} />,
};
