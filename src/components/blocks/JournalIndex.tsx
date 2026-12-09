"use client";

import Link from "next/link";
import { useState } from "react";
import j from "./journal.module.css";

export type JournalItem = { tag: string; title: string; text: string; meta?: string | null; href?: string | null };

/** Index page for the blog, guides, case studies, roadmap and changelog: a centred title and description on the page
    background, optional category pills, then the items in a three-column grid. The category is the first part of
    each item's tag ("Category · Note"); the line under the text is the item's meta, or else its notes. */
/** `bare` leaves out the page header and spacing, for a row of cards inside another page. */
export default function JournalIndex({ title, description, filters, items, empty, bare = false }: { title: string; description: string; filters?: string[]; items: JournalItem[]; empty?: string; bare?: boolean }) {
  const [filter, setFilter] = useState("All");
  // Set once a filter has been picked, so the cards fade in on a change of filter but not on page load.
  const [refiltered, setRefiltered] = useState(false);
  const shown = filter === "All" ? items : items.filter((item) => item.tag.split(" · ")[0] === filter);

  return <section className={bare ? j.bare : j.journal}>
    {!bare && <header className={j.head}>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>}

    {filters && <div className={j.pills} role="group" aria-label="Filter by category">
      {filters.map((name) => <button key={name} type="button" aria-pressed={name === filter} className={`${j.pill} ${name === filter ? j.pillOn : ""}`} onClick={() => { setFilter(name); setRefiltered(true); }}>{name}</button>)}
    </div>}

    {shown.length > 0
      ? <div className={j.grid} key={filter} data-refilter={refiltered || undefined}>{shown.map((item) => {
        const [category, ...notes] = item.tag.split(" · ");
        const meta = item.meta ?? notes.join(" · ");
        const content = <>
          <span className={`tag ${j.category}`}><span aria-hidden="true">★</span>{category}</span>
          <h2>{item.title}</h2>
          <p>{item.text}</p>
          {meta && <span className={j.meta}>{meta}</span>}
        </>;
        return item.href
          ? <Link className={`${j.card} ${j.cardLink}`} href={item.href} key={item.title}>{content}</Link>
          : <article className={j.card} key={item.title}>{content}</article>;
      })}</div>
      : <p className={j.empty}>{empty ?? "Nothing in this category yet."}</p>}
  </section>;
}
