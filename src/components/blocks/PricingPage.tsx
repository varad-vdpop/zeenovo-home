"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { animate, LayoutGroup, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import ScrollFade from "@/components/ScrollFade";
import Icon from "@/components/Icon";
import { asset } from "@/lib/assets";
import c from "@/components/blocks/styles/clinical.module.css";
import b from "./blocks.module.css";
import j from "./journal.module.css";
import p from "./pricing.module.css";
import { lines } from "./lines";
import type * as T from "./types";

type Billing = "monthly" | "yearly";
type Plan = T.PricingBlock["plans"][number];
type Addon = T.PricingBlock["addons"][number];

/** Background and line art for each add-on card, borrowed from the home page's compact cards. */
const addonTones = {
  magistral: { className: "compact-enterprise", lines: asset.intelligenceCardLines, width: 465, height: 326 },
  portal: { className: "compact-central", lines: asset.magistralCardLinesB, width: 491, height: 326 },
  enterprise: { className: "compact-sites", lines: asset.clinicalCardLines, width: 476, height: 307 },
} as const;

const money = (value: number) => `C$${value.toFixed(2)}`;
/** A year's price without trailing zeros: C$199, C$449.99. */
const yearMoney = (value: number) => `C$${Number.isInteger(value) ? value : value.toFixed(2)}`;
/** The yearly saving against twelve monthly payments, rounded to a whole percent. */
const saving = (plans: Plan[]) => Math.round(Math.min(...plans.map((plan) => 100 * (1 - plan.yearly / (plan.monthly * 12)))));

function Arrow({ tone }: { tone: "purple" | "white" }) {
  return <Image data-cta-icon className={c.arrow} src={tone === "white" ? "/assets/zeenovo-nav-arrow-primary.svg" : "/assets/zeenovo-nav-arrow-outline.svg"} alt="" aria-hidden="true" width={24} height={24} />;
}

function Check({ plus = false }: { plus?: boolean }) {
  return <svg className={plus ? p.plusIcon : p.checkIcon} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <circle cx="10" cy="10" r="8.25" />
    <path d={plus ? "M10 6.5v7M6.5 10h7" : "m6.6 10.2 2.3 2.3 4.5-4.9"} />
  </svg>;
}

/** A price that counts to its new value when the billing switch changes, so the change reads as the switch's result.
    The first render and reduced motion show the value straight away. */
function CountingMoney({ value }: { value: number }) {
  const amount = useMotionValue(value);
  const text = useTransform(amount, money);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { amount.jump(value); return; }
    const controls = animate(amount, value, { duration: 0.4, ease: [0.23, 1, 0.32, 1] });
    return () => controls.stop();
  }, [amount, value, reduce]);
  return <motion.b>{text}</motion.b>;
}

function Price({ plan, billing }: { plan: Plan; billing: Billing }) {
  const perMonth = billing === "monthly" ? plan.monthly : plan.yearly / 12;
  return <div className={p.price}>
    <p className={p.amount}><CountingMoney value={perMonth} /><small>/ month</small></p>
    <p className={p.billed}>{billing === "monthly"
      ? <>Billed monthly, or {yearMoney(plan.yearly)} a year</>
      : <><s>{money(plan.monthly * 12)}</s> {yearMoney(plan.yearly)} billed yearly</>}</p>
  </div>;
}

/** Monthly / Yearly switch, with the yearly saving on its chip. */
function BillingSwitch({ billing, onChange, save }: { billing: Billing; onChange: (billing: Billing) => void; save: number }) {
  const reduce = useReducedMotion();
  return <LayoutGroup id="billing">
    <div className={p.switch} role="radiogroup" aria-label="Billing period">
      {(["monthly", "yearly"] as const).map((option) => <button key={option} type="button" role="radio" aria-checked={billing === option} className={billing === option ? p.switchOn : ""} onClick={() => onChange(option)}>
        {billing === option && <motion.span className={p.switchPill} layoutId="billing-pill" transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.35, bounce: 0.15 }} aria-hidden="true" />}
        <span className={p.switchLabel}>{option === "monthly" ? "Monthly" : "Yearly"}{option === "yearly" && <i>Save {save}%</i>}</span>
      </button>)}
    </div>
  </LayoutGroup>;
}

export default function PricingPage({ block, visuals }: { block: T.PricingBlock; visuals: Record<Addon["visual"], ReactNode> }) {
  const [billing, setBilling] = useState<Billing>("monthly");

  return <section className={p.page}>
    <header className={j.head}>
      <h1>{lines(block.title)}</h1>
      <p>{block.description}</p>
    </header>

    <BillingSwitch billing={billing} onChange={setBilling} save={saving(block.plans)} />

    <div className={p.plans}>
      {block.plans.map((plan, index) => <ScrollFade as="article" className={`${p.plan} ${plan.featured ? p.featured : ""}`} delay={index * 60} responsiveDelay key={plan.name}>
        <div className={p.planHead}>
          <h2>{plan.name}</h2>
          {plan.badge && <span className={p.badge}>{plan.badge}</span>}
        </div>
        <p className={p.planText}>{plan.text}</p>
        <Price plan={plan} billing={billing} />
        <Link data-cta className={`${plan.featured ? c.primaryButton : c.outlineButton} ${p.planAction}`} href={plan.action.href}>
          <Arrow tone={plan.featured ? "white" : "purple"} />{plan.action.label}
        </Link>
        <ul className={p.features}>{plan.features.map((feature) => <li key={feature.title} className={feature.plus ? p.plusItem : ""}>
          <Check plus={feature.plus ?? false} />
          <span><b>{feature.title}</b>{feature.text && <small>{feature.text}</small>}</span>
        </li>)}</ul>
      </ScrollFade>)}
    </div>

    <div className={p.after}>
      <ul className={p.facts}>{block.facts.map((fact) => <li key={fact}><Check />{fact}</li>)}</ul>
      <a className={p.compareLink} href="#compare">{block.compareLink}
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      </a>
    </div>

    <div className={p.addonsHead}>
      <span className={`tag ${b.sectionTag}`}><span aria-hidden="true">★</span>{block.addonsTag}</span>
      <h2>{lines(block.addonsTitle)}</h2>
      <p>{block.addonsText}</p>
    </div>
    {/* The home page's compact product cards (homepage-fidelity.css): the status tag in the corner, the copy and
        button on top, and the app screen under them, running off the card's right and bottom edges. */}
    <div className={`product-row product-row-compact ${p.addons}`}>
      {block.addons.map((addon, index) => {
        const tone = addonTones[addon.visual];
        return <ScrollFade as="article" className={`product-card product-card-compact ${tone.className} ${p.addon}`} delay={index * 60} responsiveDelay key={addon.product}>
          <Image className="compact-lines" src={tone.lines} alt="" width={tone.width} height={tone.height} />
          <span className="tag compact-status">{addon.status}</span>
          <div className="card-copy">
            <h3>ZeeNovo <b>{addon.product}</b></h3>
            <p>{addon.text}</p>
            <div className="compact-actions">
              <Link data-cta className="button button-light" href={addon.action.href}>
                <span data-cta-icon aria-hidden="true" className="arrow arrow-light"><Icon /></span><span>{addon.action.label}</span>
              </Link>
            </div>
          </div>
          <div className={`compact-art ${p.addonArt}`}><div className={p[addon.visual]}>{visuals[addon.visual]}</div></div>
        </ScrollFade>;
      })}
    </div>

    <div className={p.compare} id="compare">
      <h2>{block.compareTitle}</h2>
      <div className={p.table} role="table" aria-label="Features in each plan">
        <div className={`${p.row} ${p.tableHead}`} role="row">
          <span role="columnheader"><span className={p.visuallyHidden}>Feature</span></span>
          {block.plans.map((plan) => <span role="columnheader" key={plan.name} className={plan.featured ? p.colFeatured : ""}>
            <b>{plan.name}</b>
            <small>{money(billing === "monthly" ? plan.monthly : plan.yearly / 12)} / month</small>
            <Link data-cta className={`${plan.featured ? c.primaryButton : c.outlineButton} ${p.tableAction}`} href={plan.action.href}>{plan.action.label}</Link>
          </span>)}
        </div>
        {block.compare.map((group) => <div role="rowgroup" key={group.title}>
          <div className={`${p.row} ${p.groupRow}`} role="row"><span role="rowheader">{group.title}</span>{block.plans.map((plan) => <span key={plan.name} className={plan.featured ? p.colFeatured : ""} aria-hidden="true" />)}</div>
          {group.rows.map((row) => <div className={p.row} role="row" key={row.label}>
            <span role="rowheader">{row.label}</span>
            {block.plans.map((plan, index) => <span role="cell" key={plan.name} className={plan.featured ? p.colFeatured : ""}>
              {row.values[index] === "yes" ? <><Check /><span className={p.visuallyHidden}>Included</span></>
                : row.values[index] === "no" ? <><i className={p.dash} aria-hidden="true" /><span className={p.visuallyHidden}>Not included</span></>
                : row.values[index]}
            </span>)}
          </div>)}
        </div>)}
      </div>
    </div>
  </section>;
}
