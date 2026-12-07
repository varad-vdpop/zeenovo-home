"use client";

import { useEffect, useState } from "react";
import {
  companyPages, groups, ledgerPages, libraryPages, mapPages, personaPages, stagePages, statementPages, timelinePages, type GroupKey,
} from "./groups";
import { CompanyHero, LedgerHero, LibraryHero, MapHero, PersonaHero, StageHero, StatementHero, TimelineHero } from "./heroes";
import { backgrounds, groupBackground, type BgKey } from "./backgrounds";
import p from "./playground.module.css";

const pagesFor: Record<GroupKey, { page: string }[]> = {
  products: stagePages,
  clinical: timelinePages,
  assure: ledgerPages,
  platform: statementPages,
  solutions: personaPages,
  provinces: mapPages,
  resources: libraryPages,
  company: companyPages,
};

function Hero({ group, index, bg }: { group: GroupKey; index: number; bg: BgKey }) {
  switch (group) {
    case "products": return <StageHero data={stagePages[index]} bg={bg} />;
    case "clinical": return <TimelineHero data={timelinePages[index]} bg={bg} />;
    case "assure": return <LedgerHero data={ledgerPages[index]} bg={bg} />;
    case "platform": return <StatementHero data={statementPages[index]} bg={bg} />;
    case "solutions": return <PersonaHero data={personaPages[index]} bg={bg} />;
    case "provinces": return <MapHero data={mapPages[index]} bg={bg} />;
    case "resources": return <LibraryHero data={libraryPages[index]} bg={bg} />;
    case "company": return <CompanyHero data={companyPages[index]} bg={bg} />;
  }
}

/** Shows one hero at a time under the real navbar, the way the page would open. The bar at the bottom switches the
 *  group (the design) and the page (the copy), and the choice is kept in the address so a link opens the same view. */
export default function HeroPlayground() {
  const [group, setGroup] = useState<GroupKey>("products");
  const [index, setIndex] = useState(0);
  const [bg, setBg] = useState<BgKey>(groupBackground.products);
  // The address is only written after it has been read, so opening a shared link never resets it to the first hero.
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = groups.find((item) => item.key === params.get("group"))?.key;
    if (fromUrl) {
      setGroup(fromUrl);
      const page = Number(params.get("page") ?? 1) - 1;
      setIndex(page >= 0 && page < pagesFor[fromUrl].length ? page : 0);
      const bgFromUrl = backgrounds.find((item) => item.key === params.get("bg"))?.key;
      setBg(bgFromUrl ?? groupBackground[fromUrl]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const url = new URL(window.location.href);
    url.searchParams.set("group", group);
    url.searchParams.set("page", String(index + 1));
    url.searchParams.set("bg", bg);
    window.history.replaceState(null, "", url);
  }, [group, index, bg, loaded]);

  const pages = pagesFor[group];
  const groupIndex = groups.findIndex((item) => item.key === group);
  const info = groups[groupIndex];
  const suggested = groupBackground[group];
  const bgInfo = backgrounds.find((item) => item.key === bg) ?? backgrounds[0];

  function chooseGroup(key: GroupKey) {
    setGroup(key);
    setIndex(0);
    setBg(groupBackground[key]);
    window.scrollTo({ top: 0 });
  }
  function step(delta: number) {
    const next = index + delta;
    if (next >= 0 && next < pages.length) { setIndex(next); return; }
    const nextGroup = groups[(groupIndex + delta + groups.length) % groups.length].key;
    setGroup(nextGroup);
    setBg(groupBackground[nextGroup]);
    setIndex(delta > 0 ? 0 : pagesFor[nextGroup].length - 1);
    window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select")) return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return <main className={p.page}>
    <Hero key={`${group}-${index}-${bg}`} group={group} index={index} bg={bg} />

    <section className={p.notes} aria-labelledby="hero-notes-title">
      <div className={p.notesHead}>
        <span className={p.notesTag}>{String(groupIndex + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")} · {info.label}</span>
        <h2 id="hero-notes-title">{info.idea}</h2>
        <p>{info.detail}</p>
        <p className={p.bgNote}><b>Background: {bgInfo.label}{bg === suggested ? " (suggested for this group)" : ""}.</b> {bgInfo.note}</p>
      </div>
      <div className={p.notesList}>
        <small>Used on every page in this group</small>
        <ul>{info.appliesTo.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className={p.overview} aria-labelledby="hero-overview-title">
      <h2 id="hero-overview-title">All eight groups</h2>
      <div className={p.overviewGrid}>
        {groups.map((item, itemIndex) => <button type="button" key={item.key} className={`${p.overviewCard} ${item.key === group ? p.overviewOn : ""}`} onClick={() => chooseGroup(item.key)}>
          <small>{String(itemIndex + 1).padStart(2, "0")} · {item.label}</small>
          <b>{item.idea}</b>
          <span>{item.detail}</span>
        </button>)}
      </div>
    </section>

    <nav className={p.dock} aria-label="Hero playground">
      <div className={p.dockRow} role="tablist" aria-label="Page group">
        {groups.map((item) => <button type="button" role="tab" aria-selected={item.key === group} key={item.key} className={`${p.chip} ${item.key === group ? p.chipOn : ""}`} onClick={() => chooseGroup(item.key)}>{item.label}</button>)}
      </div>
      <div className={p.dockRow} role="radiogroup" aria-label="Background">
        <span className={p.dockLabel}>Background</span>
        {backgrounds.map((item) => <button type="button" role="radio" aria-checked={item.key === bg} key={item.key} className={`${p.bgChip} ${item.key === bg ? p.bgOn : ""}`} onClick={() => setBg(item.key)}>
          {item.key === suggested && <i className={p.suggested} aria-label="Suggested" />}{item.label}
        </button>)}
      </div>
      <div className={p.dockRow}>
        <button type="button" className={p.stepButton} aria-label="Previous" onClick={() => step(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H6M11 7l-5 5 5 5" /></svg></button>
        <div className={p.pages} role="tablist" aria-label="Page">
          {pages.map((item, itemIndex) => <button type="button" role="tab" aria-selected={itemIndex === index} key={item.page} className={`${p.pageChip} ${itemIndex === index ? p.pageOn : ""}`} onClick={() => setIndex(itemIndex)}>{item.page}</button>)}
        </div>
        <button type="button" className={p.stepButton} aria-label="Next" onClick={() => step(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 7l5 5-5 5" /></svg></button>
      </div>
    </nav>
  </main>;
}
