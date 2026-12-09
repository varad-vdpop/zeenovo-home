import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { lines } from "@/components/blocks/lines";
import MinorScreeningPreview from "@/components/MinorScreeningPreview";
import AssureOverviewPreview from "@/components/AssureOverviewPreview";
import SitesPreview from "@/components/SitesPreview";
import { magistralScreens } from "@/components/MagistralScreens";
import { provinceMaps } from "@/components/provinces/provinceMaps";
import type {
  Action, CompanyPage, LedgerPage, LibraryPage, MapPage, PersonaPage, RowIcon, StagePage, StatementPage, TimelinePage,
} from "./groups";
import { Backdrop, type BgFocus, type BgKey, type BgTone } from "./backgrounds";
import h from "./heroes.module.css";

// Line icons, drawn on a 24px grid and stroked in currentColor (purple wherever they sit on light panels).
const paths = {
  check: "M5 12.5 9.5 17 19 7.5",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  mail: "M4 6h16v12H4zM4.5 6.5 12 12.5l7.5-6",
  calendar: "M5 6h14v13H5zM5 10h14M9 3.5v4M15 3.5v4",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20",
  arrow: "M5 12h13M13 7l5 5-5 5",
  guide: "M5 4.5h10.5L19 8v11.5H5zM15 4.5V8.5h4M8.5 12h7M8.5 15.5h5",
  article: "M4.5 5h15v14h-15zM8 9h8M8 12.5h8M8 16h5",
  case: "M4 20V9l8-5 8 5v11M9 20v-6h6v6M3 20h18",
  release: "M12 3.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 8.8l5-.7Z",
  plus: "M12 5v14M5 12h14",
  shield: "M12 3.5 19 6v5.5c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6Z",
  bars: "M5 19V11M10 19V5M15 19v-8M20 19v-4",
  doc: "M6 3.5h8.5L18 7v13.5H6zM14 3.5V7h4",
  list: "M9 7h11M9 12h11M9 17h11M4.5 7h.01M4.5 12h.01M4.5 17h.01",
} as const;
type Glyph = keyof typeof paths;

function Icon({ name, className }: { name: Glyph; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={paths[name]} /></svg>;
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={`${h.eyebrow} ${dark ? h.eyebrowDark : ""} ${h.rise}`}><span aria-hidden="true">★</span>{children}</span>;
}

/** The site's two buttons: solid purple with the white arrow, outlined with the purple arrow. Inverted on the dark hero. */
function Actions({ primary, secondary, dark = false, center = false }: { primary: Action; secondary?: Action; dark?: boolean; center?: boolean }) {
  const arrow = (light: boolean) => <Image data-cta-icon className={h.arrow} src={light ? "/assets/zeenovo-nav-arrow-primary.svg" : "/assets/zeenovo-nav-arrow-outline.svg"} alt="" aria-hidden="true" width={24} height={24} />;
  return <div className={`${h.actions} ${center ? h.actionsCenter : ""} ${h.rise}`} style={{ "--d": 3 } as CSSProperties}>
    <Link data-cta className={`${h.button} ${dark ? h.buttonLight : h.buttonSolid}`} href={primary.href}>{arrow(!dark)}{primary.label}</Link>
    {secondary && <Link data-cta className={`${h.button} ${dark ? h.buttonGhostLight : h.buttonOutline}`} href={secondary.href}>{arrow(dark)}{secondary.label}</Link>}
  </div>;
}

function Copy({ eyebrow, title, description, dark = false }: { eyebrow: string; title: string; description: string; dark?: boolean }) {
  return <>
    <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
    <h1 className={`${h.title} ${h.rise}`} style={{ "--d": 1 } as CSSProperties}>{lines(title)}</h1>
    <p className={`${h.description} ${h.rise}`} style={{ "--d": 2 } as CSSProperties}>{description}</p>
  </>;
}

/** The hero frame. With a background chosen, the frame drops its own tint and the scene is drawn behind the content. */
function Panel({ className, bg, focus, tone = "light", children }: { className: string; bg?: BgKey; focus: BgFocus; tone?: BgTone; children: ReactNode }) {
  const scene = bg && bg !== "flat";
  return <section className={`${h.panel} ${className} ${scene ? h.withBg : ""}`}>
    {scene && <Backdrop kind={bg} tone={tone} focus={focus} />}
    {children}
  </section>;
}

/* ─── Products: product stage ─────────────────────────────────────────────────────────────────────────────────── */

function ProductScreen({ screen }: { screen: StagePage["screen"] }) {
  if (screen === "assure") return <AssureOverviewPreview />;
  if (screen === "sites") return <SitesPreview plain />;
  if (screen === "magistral") { const Batch = magistralScreens.batchRecord; return <Batch />; }
  return <MinorScreeningPreview />;
}

export function StageHero({ data, bg }: { data: StagePage; bg?: BgKey }) {
  return <Panel className={h.stage} bg={bg} focus="center">
    <div className={h.stageCopy}>
      <Copy {...data} />
      <Actions primary={data.primary} secondary={data.secondary} center />
    </div>
    <div className={h.stageScreen}>
      <div className={h.stageGlass}><ProductScreen screen={data.screen} /></div>
    </div>
  </Panel>;
}

/* ─── Clinical modules: visit timeline ────────────────────────────────────────────────────────────────────────── */

export function TimelineHero({ data, bg }: { data: TimelinePage; bg?: BgKey }) {
  const { record, steps, current } = data;
  const progress = Math.min(current, steps.length - 1) / (steps.length - 1);
  return <Panel className={h.timeline} bg={bg} focus="right">
    <div className={h.splitCopy}>
      <Copy {...data} />
      <Actions primary={data.primary} secondary={data.secondary} />
    </div>
    <div className={h.timelineArt}>
      <article className={h.visit} aria-label={`Sample visit record: ${record.reason}`}>
        <header className={h.visitHead}>
          <span className={h.visitAvatar} aria-hidden="true">{record.initials}</span>
          <span className={h.visitWho}><b>{record.name}</b><small>{record.reason}</small></span>
          <span className={h.visitStatus}>{record.status}</span>
        </header>
        <ol className={h.steps} style={{ "--progress": progress } as CSSProperties}>
          {steps.map((step, index) => {
            const state = index < current ? h.stepDone : index === current ? h.stepNow : h.stepNext;
            return <li key={step.title} className={`${h.step} ${state}`} style={{ "--i": index } as CSSProperties}>
              <span className={h.stepTime}>{step.time}</span>
              <span className={h.stepDot} aria-hidden="true">{index < current && <Icon name="check" />}</span>
              <span className={h.stepText}><b>{step.title}</b><small>{step.detail}</small></span>
            </li>;
          })}
        </ol>
      </article>
    </div>
  </Panel>;
}

/* ─── Assure modules: evidence ledger ─────────────────────────────────────────────────────────────────────────── */

export function LedgerHero({ data, bg }: { data: LedgerPage; bg?: BgKey }) {
  const { ledger } = data;
  return <Panel className={h.ledgerHero} bg={bg} focus="right" tone="dark">
    <div className={h.splitCopy}>
      <Copy {...data} dark />
      <Actions primary={data.primary} secondary={data.secondary} dark />
    </div>
    <div className={h.ledgerArt}>
      <article className={h.ledger} aria-label={`Sample ${ledger.title.toLowerCase()} in ZeeNovo Assure`}>
        <header className={h.ledgerHead}>
          <span className={h.ledgerIcon}><Icon name="shield" /></span>
          <span className={h.ledgerTitle}><b>{ledger.title}</b><small>{ledger.sub}</small></span>
          <span className={h.ledgerAction}><Icon name="plus" />{ledger.action}</span>
        </header>
        <div className={h.ledgerStats}>
          {ledger.stats.map((stat) => <span key={stat.label}><b>{stat.value}</b><small>{stat.label}</small></span>)}
        </div>
        <ul className={h.ledgerRows}>
          {ledger.rows.map((row, index) => <li key={row.title} style={{ "--i": index } as CSSProperties}>
            {row.id && <span className={h.rowId}>{row.id}</span>}
            <span className={h.rowMain}>
              <b>{row.title}</b>
              {row.bar !== undefined
                ? <span className={h.rowBar}><i style={{ "--w": row.bar / 100 } as CSSProperties} /></span>
                : null}
              <small>{row.meta}</small>
            </span>
            <span className={`${h.pill} ${h[`tone_${row.status.tone}`]}`}>{row.status.label}</span>
          </li>)}
        </ul>
        <footer className={h.ledgerFoot}><Icon name="check" />{ledger.footer}</footer>
      </article>
    </div>
  </Panel>;
}

/** The first line in ink, the lines after it in the brand purple. */
function statementLines(title: string) {
  const [first, ...rest] = title.split(" / ");
  return <>{first}{rest.length > 0 && <><br />{" "}<em>{rest.join(" ")}</em></>}</>;
}

/* ─── About the platform: editorial statement ─────────────────────────────────────────────────────────────────── */

export function StatementHero({ data, bg }: { data: StatementPage; bg?: BgKey }) {
  return <Panel className={h.statement} bg={bg} focus="center">
    <div className={h.statementTop}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h1 className={`${h.statementTitle} ${h.rise}`} style={{ "--d": 1 } as CSSProperties}>{statementLines(data.title)}</h1>
      <div className={h.statementRow}>
        <p className={`${h.description} ${h.rise}`} style={{ "--d": 2 } as CSSProperties}>{data.description}</p>
        <Actions primary={data.primary} secondary={data.secondary} />
      </div>
    </div>
    <ul className={h.proof}>
      {data.proof.map((item, index) => <li key={item.figure} className={h.rise} style={{ "--d": 4 + index * 0.6 } as CSSProperties}>
        <b>{item.figure}</b><span>{item.text}</span>
      </li>)}
    </ul>
  </Panel>;
}

/* ─── Solutions: persona portrait ─────────────────────────────────────────────────────────────────────────────── */

function RowLead({ row }: { row: PersonaPage["card"]["rows"][number] }) {
  if ("icon" in row) return <span className={h.cardIcon}><Icon name={row.icon as RowIcon} /></span>;
  return <b>{row.value}</b>;
}

export function PersonaHero({ data, bg }: { data: PersonaPage; bg?: BgKey }) {
  return <Panel className={h.persona} bg={bg} focus="left">
    <div className={`${h.portrait} ${h[`tint_${data.tint}`]}`}>
      <Image className={h.portraitPhoto} src={data.person.src} alt="" width={data.person.width} height={data.person.height} sizes="(max-width: 760px) 70vw, 420px" priority />
      <article className={h.dayCard} aria-label={`Sample: ${data.card.label}`}>
        <small>{data.card.label}</small>
        <strong>{data.card.title}</strong>
        <ul>{data.card.rows.map((row) => <li key={row.text}><RowLead row={row} /><span>{row.text}</span></li>)}</ul>
      </article>
    </div>
    <div className={h.personaCopy}>
      <Copy {...data} />
      <ul className={`${h.points} ${h.rise}`} style={{ "--d": 2.5 } as CSSProperties}>
        {data.points.map((point) => <li key={point}><span><Icon name="check" /></span>{point}</li>)}
      </ul>
      <Actions primary={data.primary} secondary={data.secondary} />
    </div>
  </Panel>;
}

/* ─── Provinces: map with programs ────────────────────────────────────────────────────────────────────────────── */

function ProvinceShape({ page }: { page: MapPage }) {
  if ("image" in page.map) {
    return <Image className={h.mapShape} src={page.map.image} alt={`Map of ${page.province}`} width={page.map.width} height={page.map.height} priority />;
  }
  const map = provinceMaps[page.map.slug];
  const id = `hp-map-${page.map.slug}`;
  return <svg className={h.mapShape} viewBox={map.viewBox} role="img" aria-label={`Map of ${page.province}`}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#D5D3FD" /><stop offset="1" stopColor="#3B309D" /></linearGradient></defs>
    <path d={map.d} fill={`url(#${id})`} />
  </svg>;
}

function mapSize(page: MapPage) {
  if ("image" in page.map) return { w: page.map.width, h: page.map.height };
  const map = provinceMaps[page.map.slug];
  return { w: map.width, h: map.height };
}

export function MapHero({ data, bg }: { data: MapPage; bg?: BgKey }) {
  const size = mapSize(data);
  return <Panel className={h.mapHero} bg={bg} focus="right">
    <div className={h.splitCopy}>
      <span className={`${h.status} ${data.status.available ? h.statusOn : ""} ${h.rise}`}><i aria-hidden="true" />{data.status.label}</span>
      <h1 className={`${h.title} ${h.rise}`} style={{ "--d": 1 } as CSSProperties}>{lines(data.title)}</h1>
      <p className={`${h.description} ${h.rise}`} style={{ "--d": 2 } as CSSProperties}>{data.description}</p>
      <Actions primary={data.primary} secondary={data.secondary} />
    </div>
    <div className={h.mapArt}>
      <div className={h.mapFrame} style={{ "--ratio": size.w / size.h, aspectRatio: `${size.w} / ${size.h}` } as CSSProperties}>
        <ProvinceShape page={data} />
        {data.pins.map((pin, index) => <span key={pin.label} className={`${h.pin} ${pin.side === "left" ? h.pinLeft : ""} ${pin.side === "right" && pin.x > 50 ? h.pinFlipPhone : ""}`} style={{ left: `${pin.x}%`, top: `${pin.y}%`, "--i": index } as CSSProperties}>
          <i aria-hidden="true" /><span>{pin.label}</span>
        </span>)}
      </div>
      <span className={h.mapLabel}>{data.eyebrow}</span>
    </div>
  </Panel>;
}

/* ─── Resources: library header ───────────────────────────────────────────────────────────────────────────────── */

export function LibraryHero({ data, bg }: { data: LibraryPage; bg?: BgKey }) {
  const { featured } = data;
  return <Panel className={h.library} bg={bg} focus="right">
    <div className={h.libraryCopy}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h1 className={`${h.libraryTitle} ${h.rise}`} style={{ "--d": 1 } as CSSProperties}>{data.title}</h1>
      <p className={`${h.description} ${h.rise}`} style={{ "--d": 2 } as CSSProperties}>{data.description}</p>
      <label className={`${h.search} ${h.rise}`} style={{ "--d": 3 } as CSSProperties}>
        <Icon name="search" />
        <input type="search" placeholder={data.search} aria-label={data.search} />
      </label>
      <div className={`${h.filters} ${h.rise}`} style={{ "--d": 3.6 } as CSSProperties}>
        {data.filters.map((filter, index) => <button type="button" key={filter} className={index === 0 ? h.filterOn : ""}>{filter}</button>)}
      </div>
    </div>
    <article className={`${h.featured} ${h.rise}`} style={{ "--d": 2 } as CSSProperties}>
      <div className={h.featuredCover} aria-hidden="true">
        <span className={h.coverIcon}><Icon name={featured.icon} /></span>
      </div>
      <div className={h.featuredBody}>
        <span className={h.featuredTag}><b>Featured</b>{featured.tag}</span>
        <strong>{featured.title}</strong>
        <p>{featured.text}</p>
        <span className={h.featuredFoot}><small>{featured.meta}</small><span>{featured.action}<Icon name="arrow" /></span></span>
      </div>
    </article>
  </Panel>;
}

/* ─── Company: centred and human ──────────────────────────────────────────────────────────────────────────────── */

export function CompanyHero({ data, bg }: { data: CompanyPage; bg?: BgKey }) {
  return <Panel className={h.company} bg={bg} focus="center">
    <div className={h.companyCopy}>
      <Copy {...data} />
      <Actions primary={data.primary} secondary={data.secondary} center />
    </div>
    <div className={h.tiles}>
      {data.tiles.map((tile, index) => {
        const style = { "--d": 4 + index * 0.7 } as CSSProperties;
        if (tile.kind === "photo") return <figure key={index} className={`${h.tile} ${h.tilePhoto} ${h.rise}`} style={style}>
          <Image src={tile.src} alt="" width={tile.width} height={tile.height} sizes="(max-width: 760px) 80vw, 380px" />
          <figcaption>{tile.caption}</figcaption>
        </figure>;
        if (tile.kind === "statement") return <div key={index} className={`${h.tile} ${h.tileStatement} ${h.rise}`} style={style}>
          <small>{tile.label}</small><p>{tile.text}</p>
        </div>;
        return <div key={index} className={`${h.tile} ${h.tileList} ${h.rise}`} style={style}>
          <small>{tile.label}</small>
          <ul>{tile.items.map((item) => <li key={item}><span><Icon name="check" /></span>{item}</li>)}</ul>
        </div>;
      })}
    </div>
  </Panel>;
}
