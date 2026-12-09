"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";
import s from "./landing.module.css";
import { allServices, categoryCount, chain, isCleanName, serviceCount } from "./data";
import { CatalogBody, type ServiceDisplay } from "./CatalogVariants";
import { SiteFooter } from "./Footers";
import { StepsSection } from "./StepsSection";
import { ChainMark, IconArrowUpRight, IconPill, IconSearch, IconSyringe, WaveLines } from "./icons";
import { themes, type CatalogVariant } from "./themes";

// "Booked in a few minutes" is parked for now.
const SHOW_STEPS = false;

const STORAGE_KEY = "pharmacy-landing-preview";

/* ---------------------------------------------------------- search field */

// Shown as soon as the search box is focused, before anything is typed. Most visits are for a vaccine.
const SUGGESTED = [
  "Flu Shot",
  "High-Dose Flu Shot (65+)",
  "COVID-19 Vaccine",
  "Flu Shot and COVID-19 Vaccine",
  "Shingrix Injection",
  "Other Vaccine",
  "Prolia Injection",
];
const suggestedServices = SUGGESTED.map((name) => allServices.find((service) => service.name === name)).filter((service) => service !== undefined);
const MAX_SUGGESTIONS = 7;

// A smooth scroll that moves on the very first frame and eases into place (ease-out, so there is no
// slow start that reads as a delay). Stops if the visitor scrolls themselves.
const GLIDE_MS = 600;
const easeOutQuart = (t: number) => 1 - (1 - t) ** 4;

function glideScroll(distance: number) {
  const start = window.scrollY;
  const startTime = performance.now();
  let frame = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
  };
  const step = (now: number) => {
    const t = Math.min(1, (now - startTime) / GLIDE_MS);
    window.scrollTo(0, start + distance * easeOutQuart(t));
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  frame = requestAnimationFrame(step);
  return stop;
}

function ServiceSearch({ id, value, onChange, onSubmit }: { id: string; value: string; onChange: (value: string) => void; onSubmit: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listRef = useRef<HTMLUListElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const listId = `${id}-list`;
  const typed = value.trim().length > 0;

  const suggestions = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return suggestedServices;
    return allServices.filter((service) => isCleanName(service.name) && service.name.toLowerCase().includes(q)).slice(0, MAX_SUGGESTIONS);
  }, [value]);

  const showList = open && suggestions.length > 0;

  // When the list opens, scroll just far enough that all of it is on screen, keeping the field below the nav.
  // A layout effect, so the scroll starts in the same frame the list appears.
  useLayoutEffect(() => {
    if (!showList) return;
    const list = listRef.current;
    const form = formRef.current;
    if (!list || !form) return;
    const navHeight = parseFloat(getComputedStyle(form).getPropertyValue("--nav-h")) || 68;
    const overflow = list.getBoundingClientRect().bottom + 24 - window.innerHeight;
    const room = form.getBoundingClientRect().top - (navHeight + 12);
    const distance = Math.min(overflow, room);
    if (distance <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollBy(0, distance);
      return;
    }
    return glideScroll(distance);
  }, [showList, suggestions.length]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const pick = active >= 0 ? suggestions[active]?.name : undefined;
    setOpen(false);
    setActive(-1);
    onSubmit(pick ?? value);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!suggestions.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActive((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (index <= 0 ? suggestions.length - 1 : index - 1));
    } else if (event.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  return (
    <form ref={formRef} role="search" className={s.search} onSubmit={submit}>
      <div className={s.searchField}>
        <IconSearch className={s.searchIcon} />
        <label htmlFor={`${id}-input`} className={s.srOnly}>
          Search services
        </label>
        <input
          id={`${id}-input`}
          className={s.searchInput}
          type="search"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          placeholder="Search a service"
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={onKeyDown}
        />
        <button type="submit" className={s.searchButton}>
          Search
        </button>
      </div>
      {showList && (
        <ul ref={listRef} id={listId} role="listbox" aria-label={typed ? "Matching services" : "Suggestions"} className={s.suggestions}>
          {!typed && (
            <li role="presentation" className={s.suggestionHead}>
              Suggestions
            </li>
          )}
          {suggestions.map((service, index) => (
            <li
              key={`${service.category}-${service.name}`}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              className={s.suggestion}
              data-active={index === active || undefined}
              onMouseDown={(event) => {
                event.preventDefault();
                setOpen(false);
                onSubmit(service.name);
              }}
              onMouseEnter={() => setActive(index)}
            >
              <span>{service.name}</span>
              <span className={s.suggestionMeta}>{service.category}</span>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

/* ---------------------------------------------------------------- page */

export default function PharmacyLanding({ fontClassName }: { fontClassName: string }) {
  const [themeId, setThemeId] = useState(themes[0].id);
  // The sidebar list was chosen from the five explorations; the others stay in CatalogVariants.tsx.
  const catalogVariant: CatalogVariant = "sidebar";
  const [serviceDisplay, setServiceDisplay] = useState<ServiceDisplay>("list");
  const [query, setQuery] = useState("");
  const [heroQuery, setHeroQuery] = useState("");
  const [ctaQuery, setCtaQuery] = useState("");
  const [loaded, setLoaded] = useState(false);
  const catalogRef = useRef<HTMLElement>(null);
  const baseId = useId();

  // Remember the reviewer's last theme and service layout in this browser only.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
      if (themes.some((t) => t.id === saved.theme)) setThemeId(saved.theme);
      if (saved.services === "list" || saved.services === "cards") setServiceDisplay(saved.services);
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: themeId, services: serviceDisplay }));
    } catch {}
  }, [loaded, themeId, serviceDisplay]);

  const theme = themes.find((t) => t.id === themeId) ?? themes[0];

  function search(value: string) {
    setQuery(value.trim());
    requestAnimationFrame(() => catalogRef.current?.scrollIntoView({ block: "start" }));
  }

  return (
    <div className={`${s.page} ${fontClassName}`} style={{ "--brand": theme.brand } as CSSProperties}>
      <SiteNav />
      <div className={s.shell}>
        <Hero query={heroQuery} onQuery={setHeroQuery} onSearch={search} searchId={`${baseId}-hero`} />
        <main className={s.main}>
          <Stats />
          {SHOW_STEPS && <StepsSection />}
          <section ref={catalogRef} id="services" className={s.catalog}>
            <div className={s.catalogHead}>
              <h2 className={s.h2}>
                Every service, <span className={s.accent}>one place.</span>
              </h2>
              <p className={s.catalogMeta}>
                {serviceCount} services · {categoryCount} categories
              </p>
            </div>
            <CatalogBody variant={catalogVariant} query={query} onQuery={setQuery} display={serviceDisplay} />
          </section>
          <Closing query={ctaQuery} onQuery={setCtaQuery} onSearch={search} searchId={`${baseId}-cta`} />
        </main>
      </div>
      <SiteFooter />
      <PreviewBar themeId={themeId} onTheme={setThemeId} serviceDisplay={serviceDisplay} onServiceDisplay={setServiceDisplay} />
    </div>
  );
}

/* ----------------------------------------------------------------- nav */

function SiteNav() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  // Shows the nav's hairline once the page has scrolled under it.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <div ref={sentinelRef} className={s.navSentinel} aria-hidden="true" />
    <header className={s.navBar} data-scrolled={scrolled || undefined}>
      <nav aria-label="Site" className={s.navInner}>
        <a className={s.brand} href="#" aria-label={`${chain.name} home`}>
          <ChainMark className={s.brandMark} />
          <span className={s.brandName}>{chain.name}</span>
        </a>
        <div className={s.navActions}>
          <a className={s.navLink} href="#services">
            All services
          </a>
          <a className={s.navCta} href="#find">
            <IconArrowUpRight className={s.icon16} />
            Book a service
          </a>
        </div>
      </nav>
    </header>
    </>
  );
}

/* ---------------------------------------------------------------- hero */

function Hero({ query, onQuery, onSearch, searchId }: { query: string; onQuery: (value: string) => void; onSearch: (value: string) => void; searchId: string }) {
  return (
    <div className={s.heroPanel}>
      <div className={s.heroArt} aria-hidden="true">
        <WaveLines className={s.heroWave} />
      </div>
      <section className={s.hero}>
        <p className={s.heroChip}>
          <span className={s.chipIcons} aria-hidden="true">
            <span className={s.chipIcon}>
              <IconPill className={s.icon14} />
            </span>
            <span className={s.chipIcon}>
              <IconSyringe className={s.icon14} />
            </span>
            <span className={s.chipIcon}>
              <IconPill className={s.icon14} />
            </span>
          </span>
          {chain.pharmacies} pharmacies across {chain.province}
        </p>
        <h1 className={s.heroTitle}>
          Book care at a {chain.name} pharmacy <span className={s.accent}>near you.</span>
        </h1>
        <p className={s.heroLead}>Find the service you need, pick the nearest location and book online in a few minutes.</p>
        <div id="find" className={s.heroSearch}>
          <ServiceSearch id={searchId} value={query} onChange={onQuery} onSubmit={onSearch} />
        </div>
      </section>
    </div>
  );
}

/* --------------------------------------------------------------- stats */

function Stats() {
  const stats = [
    { value: chain.pharmacies, title: "pharmacies", text: "in the network" },
    { value: 1, title: "province", text: chain.province },
    { value: serviceCount, title: "services", text: "to book online, any time" },
    { value: categoryCount, title: "kinds of care", text: "From vaccines to prescriptions" },
  ];
  return (
    <section className={s.stats} aria-label="The network at a glance">
      <ul className={s.statList}>
        {stats.map((stat) => (
          <li key={stat.title} className={s.stat}>
            <span className={s.statValue}>{stat.value}</span>
            <span className={s.statCopy}>
              <span className={s.statTitle}>{stat.title}</span>
              <span className={s.statText}>{stat.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------- closing */

function Closing({ query, onQuery, onSearch, searchId }: { query: string; onQuery: (value: string) => void; onSearch: (value: string) => void; searchId: string }) {
  return (
    <section className={s.closingWrap}>
      <div className={s.closing}>
        <div className={s.closingArt} aria-hidden="true">
          <WaveLines className={s.closingWave} />
        </div>
        <div className={s.closingCopy}>
          <h2 className={s.closingTitle}>
            Find a <span className={s.keepWhole}>{chain.name}</span> pharmacy <span className={s.accent}>near you.</span>
          </h2>
          <p className={s.closingText}>Ready when you are. Search for a service, choose a location and book a time online.</p>
        </div>
        <ServiceSearch id={searchId} value={query} onChange={onQuery} onSubmit={onSearch} />
      </div>
    </section>
  );
}

/* --------------------------------------------------------- preview bar */

function PreviewBar({
  themeId,
  onTheme,
  serviceDisplay,
  onServiceDisplay,
}: {
  themeId: string;
  onTheme: (id: string) => void;
  serviceDisplay: ServiceDisplay;
  onServiceDisplay: (display: ServiceDisplay) => void;
}) {
  const themeName = themes.find((t) => t.id === themeId)?.name;
  return (
    <div className={s.previewBar} role="region" aria-label="Preview controls">
      <div className={s.previewGroup} role="group" aria-label="Theme">
        <span className={s.previewLabel}>Theme</span>
        {themes.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={s.swatch}
            style={{ "--swatch": theme.brand } as CSSProperties}
            aria-pressed={theme.id === themeId}
            aria-label={theme.name}
            title={theme.name}
            onClick={() => onTheme(theme.id)}
          />
        ))}
        <span className={s.previewName}>{themeName}</span>
      </div>
      <div className={s.previewGroup} role="group" aria-label="Services layout">
        <span className={s.previewLabel}>Services</span>
        {(["list", "cards"] as const).map((display) => (
          <button
            key={display}
            type="button"
            className={s.previewTextOption}
            aria-pressed={serviceDisplay === display}
            onClick={() => onServiceDisplay(display)}
          >
            {display === "list" ? "List" : "Cards"}
          </button>
        ))}
      </div>
    </div>
  );
}
