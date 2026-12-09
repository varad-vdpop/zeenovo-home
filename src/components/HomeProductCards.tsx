import Image from "next/image";
import type { ReactNode } from "react";
import { asset } from "@/lib/assets";
import ScrollFade from "@/components/ScrollFade";
import AssureOverviewPreview from "@/components/AssureOverviewPreview";
import Icon from "@/components/Icon";
import SitesPreview from "@/components/SitesPreview";
import CentralPreview from "@/components/CentralPreview";
import { EnterpriseOverview } from "@/components/EnterpriseScreens";
import { paragraphLines } from "@/components/blocks/lines";
import { imageOf, type ProductsGridBlock } from "@/components/blocks/types";

type Card = Pick<ProductsGridBlock["clinical"], "title" | "highlight" | "text" | "action">;

function Button({ action }: { action: Card["action"] }) {
  return (
    <a data-cta className="button button-light" href={action.href}>
      <span data-cta-icon aria-hidden="true" className="arrow arrow-light"><Icon /></span>
      <span>{action.label}</span>
    </a>
  );
}

function Copy({ card, actions }: { card: Card; actions?: ReactNode }) {
  return <div className="card-copy">
    <h3>{card.title} <b>{card.highlight}</b></h3>
    <p>{paragraphLines(card.text)}</p>
    {actions ?? <Button action={card.action} />}
  </div>;
}

function Status({ text }: { text?: string | null }) {
  return text ? <span className="tag compact-status">{text}</span> : null;
}

function Cover({ media }: { media: ProductsGridBlock["clinical"]["photo"] }) {
  const photo = imageOf(media);
  return <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />;
}

export default function HomeProductCards({ block }: { block: ProductsGridBlock }) {
  const phone = imageOf(block.voice.illustration);
  const compactProducts = [
    { key: "sites", card: block.sites, lines: asset.clinicalCardLines, width: 476, height: 307, art: <SitesPreview /> },
    { key: "enterprise", card: block.enterprise, lines: asset.intelligenceCardLines, width: 465, height: 326, art: <EnterpriseOverview /> },
    { key: "central", card: block.central, lines: asset.magistralCardLinesB, width: 491, height: 326, art: <CentralPreview tight /> },
  ];
  return (
    <section className="section products" id="products">
      <ScrollFade as="h2">{block.title}</ScrollFade>
      <div className="product-grid">
        <div className="product-row product-row-top">
          <ScrollFade as="article" className="product-card clinical">
            <Image className="clinical-lines" src={asset.clinicalCardLines} alt="" width={476} height={307} />
            <Copy card={block.clinical} />
            <div className="clinical-doctor"><Cover media={block.clinical.photo} /></div>
          </ScrollFade>
          <ScrollFade as="article" className="product-card assure" delay={60} responsiveDelay>
            <Image className="assure-lines" src={asset.assureCardLines} alt="" width={763} height={430} />
            <Copy card={block.assure} />
            <AssureOverviewPreview />
          </ScrollFade>
        </div>
        <div className="product-row product-row-bottom">
          <ScrollFade as="article" className="product-card magistral">
            <Image className="magistral-lines magistral-lines-a" src={asset.magistralCardLinesA} alt="" width={628} height={262} />
            <Image className="magistral-lines magistral-lines-b" src={asset.magistralCardLinesB} alt="" width={491} height={326} />
            <Copy card={block.magistral} actions={<div className="compact-actions"><Button action={block.magistral.action} /><Status text={block.magistral.status} /></div>} />
            <div className="magistral-doctor"><Cover media={block.magistral.photo} /></div>
          </ScrollFade>
          <ScrollFade as="article" className="product-card intelligence" delay={60} responsiveDelay>
            <Image className="intelligence-lines" src={asset.intelligenceCardLines} alt="" width={465} height={326} />
            <Copy card={block.voice} />
            <Image className="phone" src={phone.src} alt={phone.alt} width={363} height={301} />
          </ScrollFade>
        </div>
        <div className="product-row product-row-compact">
          {compactProducts.map((product, index) => (
            <ScrollFade as="article" key={product.key} className={`product-card product-card-compact compact-${product.key}`} delay={index * 60} responsiveDelay>
              <Image className="compact-lines" src={product.lines} alt="" width={product.width} height={product.height} />
              <Status text={product.card.status} />
              <Copy card={product.card} actions={<div className="compact-actions"><Button action={product.card.action} /></div>} />
              <div className="compact-art"><div>{product.art}</div></div>
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  );
}
