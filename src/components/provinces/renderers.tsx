import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { lines } from "@/components/blocks/lines";
import { presentLink, type AreaBlockType, type ProvinceHeroBlock, type ProvinceRealityBlock, type Renderers } from "@/components/blocks/types";
import { asset } from "@/lib/assets";
import ProvinceMapArt from "./ProvinceMapArt";
import styles from "./province.module.css";

function Arrow() {
  return <span data-cta-icon aria-hidden="true"><Icon /></span>;
}

function ProvinceHero({ block }: { block: ProvinceHeroBlock }) {
  const secondary = presentLink(block.secondary);
  return <section className={styles.hero} aria-labelledby="province-title" data-parallax-zone>
    <div className={styles.heroBackdrop}>
      <Image className={styles.heroArt} src={asset.provinces.heroArt} alt="" width={574} height={816} priority />
    </div>
    <div className={styles.heroCopy} data-reveal>
      <span className="tag hero-pill"><span aria-hidden="true">★</span>{block.eyebrow}</span>
      <h1 id="province-title">{lines(block.title)}</h1>
      <p className={styles.heroDescription}>{block.description}</p>
      <div className={styles.heroActions}>
        <Link data-cta className={styles.primaryButton} href={block.primary.href}><Arrow />{block.primary.label}</Link>
        {secondary && <Link data-cta className={styles.secondaryButton} href={secondary.href}><Arrow />{secondary.label}</Link>}
      </div>
    </div>
    <div className={styles.ontarioMapFrame} data-reveal>
      <div className={styles.ontarioMapVisual}>
        <ProvinceMapArt map={block.map} />
      </div>
    </div>
  </section>;
}

function ProvinceReality({ block }: { block: ProvinceRealityBlock }) {
  return <section className={styles.reality}>
    <div className={styles.realityHeading} data-reveal>
      <div><p>{block.eyebrow}</p><h2>{block.title}</h2></div>
      <span>{block.side}</span>
    </div>
    <div className={styles.realityGrid}>
      {block.items.map((item, index) => <article className={styles.realityCard} key={item.id ?? item.title} data-reveal style={{ "--delay": `${index * 80}ms` } as CSSProperties}>
        <small>{String(index + 1).padStart(2, "0")}</small>
        <span aria-hidden="true">“</span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </article>)}
    </div>
  </section>;
}

export const provincesRenderers: Renderers<AreaBlockType<"province">> = {
  provinceHero: (block) => <ProvinceHero block={block} />,
  provinceReality: (block) => <ProvinceReality block={block} />,
};
