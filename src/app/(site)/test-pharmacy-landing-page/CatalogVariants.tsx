"use client";

// Five ways to present the service catalogue. All share the same rows and buttons; they differ only in how
// a visitor narrows 41 services down to one. Built for every age group: 16px+ text, 48px targets,
// plain labels, nothing hidden behind hover, no motion beyond hover and press feedback.

import { useId, useState } from "react";
import s from "./landing.module.css";
import { categories, groupCount, groups, plural, serviceCount, type FlatCategory, type Service } from "./data";
import { IconArrowLeft, IconArrowUpRight, IconCheck, IconChevronDown, IconClose, IconPin, IconSearch, groupIcon } from "./icons";
import type { CatalogVariant } from "./themes";

/* ------------------------------------------------------------ shared */

function ServiceRow({ service }: { service: Service }) {
  return (
    <li className={s.row}>
      <div className={s.rowInfo}>
        <span className={s.rowName}>{service.name}</span>
        <span className={s.rowMeta}>
          <IconPin className={s.icon16} />
          Available at {plural(service.locations, "location")}
        </span>
      </div>
      <button type="button" className={s.choose} aria-label={`Choose ${service.name}`}>
        Choose
        <IconArrowUpRight className={s.icon16} />
      </button>
    </li>
  );
}

function ServiceRows({ services, columns }: { services: Service[]; columns?: boolean }) {
  return (
    <ul className={`${s.rows} ${columns ? s.rowsColumns : ""}`}>
      {services.map((service) => (
        <ServiceRow key={service.name} service={service} />
      ))}
    </ul>
  );
}

/** Services as cards: the same content and Choose button as a row, laid out in a grid. */
function ServiceCards({ services }: { services: Service[] }) {
  return (
    <ul className={s.serviceGrid}>
      {services.map((service) => (
        <li key={service.name} className={s.serviceTile}>
          <span className={s.serviceTileName}>{service.name}</span>
          <span className={s.rowMeta}>
            <IconPin className={s.icon16} />
            Available at {plural(service.locations, "location")}
          </span>
          <button type="button" className={`${s.choose} ${s.chooseWide}`} aria-label={`Choose ${service.name}`}>
            Choose
            <IconArrowUpRight className={s.icon16} />
          </button>
        </li>
      ))}
    </ul>
  );
}

export type ServiceDisplay = "list" | "cards";

function Services({ services, display, columns }: { services: Service[]; display: ServiceDisplay; columns?: boolean }) {
  return display === "cards" ? <ServiceCards services={services} /> : <ServiceRows services={services} columns={columns} />;
}

function CategoryIcon({ groupId, large }: { groupId: string; large?: boolean }) {
  const Icon = groupIcon[groupId];
  return (
    <span className={`${s.catIcon} ${large ? s.catIconLarge : ""}`}>
      <Icon className={large ? s.icon24 : s.icon20} />
    </span>
  );
}

function matches(query: string) {
  const q = query.trim().toLowerCase();
  return categories
    .map((category) => ({ ...category, services: category.services.filter((service) => service.name.toLowerCase().includes(q)) }))
    .filter((category) => category.services.length > 0);
}

/** Results for a search started from the hero or closing search box. */
function SearchResults({ query, onClear, display }: { query: string; onClear: () => void; display: ServiceDisplay }) {
  const found = matches(query);
  const total = found.reduce((sum, c) => sum + c.services.length, 0);
  return (
    <div className={s.results}>
      <div className={s.resultsHead}>
        <p className={s.resultsTitle}>
          {total === 0 ? `No services match “${query.trim()}”` : `${plural(total, "service")} match “${query.trim()}”`}
        </p>
        <button type="button" className={s.secondaryButton} onClick={onClear}>
          <IconClose className={s.icon16} />
          Clear search
        </button>
      </div>
      {total === 0 && <p className={s.resultsHint}>Check the spelling, or clear the search to see every service.</p>}
      {found.map((category) => (
        <div key={category.id} className={s.resultGroup}>
          <h3 className={s.resultGroupTitle}>{category.name}</h3>
          <Services services={category.services} display={display} columns />
        </div>
      ))}
    </div>
  );
}

/* ----------------------------------------------- 1. category cards */

function CardsVariant() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = categories.find((c) => c.id === openId);

  if (open) {
    return (
      <div className={s.cardsDetail}>
        <button type="button" className={s.secondaryButton} onClick={() => setOpenId(null)}>
          <IconArrowLeft className={s.icon16} />
          All categories
        </button>
        <div className={s.detailHead}>
          <CategoryIcon groupId={open.groupId} large />
          <div>
            <h3 className={s.detailTitle}>{open.name}</h3>
            <p className={s.detailText}>{open.description}</p>
          </div>
        </div>
        <ServiceRows services={open.services} columns />
      </div>
    );
  }

  return (
    <ul className={s.cardGrid}>
      {categories.map((category) => (
        <li key={category.id}>
          <button type="button" className={s.catCard} onClick={() => setOpenId(category.id)}>
            <CategoryIcon groupId={category.groupId} />
            <span className={s.catCardName}>{category.name}</span>
            <span className={s.catCardText}>{category.description}</span>
            <span className={s.catCardFoot}>
              {plural(category.services.length, "service")}
              <IconArrowUpRight className={s.icon16} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------------------------- 2. accordion */

function AccordionVariant() {
  const [openIds, setOpenIds] = useState<string[]>([categories[0].id]);
  const toggle = (id: string) => setOpenIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  const baseId = useId();

  return (
    <div className={s.accordion}>
      {groups.map((group) => (
        <div key={group.id} className={s.accGroup}>
          <h3 className={s.accGroupTitle}>
            <CategoryIcon groupId={group.id} />
            {group.name}
          </h3>
          <ul className={s.accList}>
            {group.categories.map((category) => {
              const isOpen = openIds.includes(category.id);
              const panelId = `${baseId}-${category.id}`;
              return (
                <li key={category.id} className={s.accItem} data-open={isOpen || undefined}>
                  <button type="button" className={s.accButton} aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(category.id)}>
                    <span className={s.accText}>
                      <span className={s.accName}>{category.name}</span>
                      <span className={s.accDesc}>{category.description}</span>
                    </span>
                    <span className={s.countPill}>{category.services.length}</span>
                    <IconChevronDown className={s.accChevron} />
                  </button>
                  {isOpen && (
                    <div id={panelId} className={s.accPanel}>
                      <ServiceRows services={category.services} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------- 3. sidebar list */

function SidebarVariant({ display }: { display: ServiceDisplay }) {
  const [activeId, setActiveId] = useState(categories[0].id);
  const active = categories.find((c) => c.id === activeId) ?? categories[0];
  const selectId = useId();

  return (
    <div className={s.sidebarLayout}>
      <div className={s.sidebarSelect}>
        <label htmlFor={selectId} className={s.fieldLabel}>
          Choose a category
        </label>
        <div className={s.selectWrap}>
          <select id={selectId} className={s.select} value={activeId} onChange={(event) => setActiveId(event.target.value)}>
            {groups.map((group) => (
              <optgroup key={group.id} label={group.name}>
                {group.categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.services.length})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <IconChevronDown className={s.selectChevron} />
        </div>
      </div>

      <nav className={s.sidebar} aria-label="Service categories">
        {groups.map((group) => {
          const GroupIcon = groupIcon[group.id];
          return (
          <div key={group.id} className={s.sideGroup}>
            <span className={s.sideGroupTitle}>
              <GroupIcon className={s.icon16} />
              {group.name}
            </span>
            <ul>
              {group.categories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    className={s.sideItem}
                    aria-current={category.id === activeId ? "true" : undefined}
                    onClick={() => setActiveId(category.id)}
                  >
                    <span>{category.name}</span>
                    <span className={s.sideCount}>{category.services.length}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          );
        })}
      </nav>

      <div className={s.sideMain}>
        <div className={s.detailHead}>
          <CategoryIcon groupId={active.groupId} large />
          <div>
            <h3 className={s.detailTitle}>{active.name}</h3>
            <p className={s.detailText}>{active.description}</p>
          </div>
        </div>
        <Services services={active.services} display={display} />
      </div>
    </div>
  );
}

/* --------------------------------------------- 4. search and filter */

function FilterVariant({ query, onQuery }: { query: string; onQuery: (value: string) => void }) {
  const [categoryId, setCategoryId] = useState<string>("all");
  const inputId = useId();
  const q = query.trim().toLowerCase();

  const shown: (Service & { category: FlatCategory })[] = categories
    .filter((category) => categoryId === "all" || category.id === categoryId)
    .flatMap((category) => category.services.map((service) => ({ ...service, category })))
    .filter((service) => !q || service.name.toLowerCase().includes(q));

  return (
    <div className={s.filterLayout}>
      <div className={s.bigSearch}>
        <IconSearch className={s.icon20} />
        <label htmlFor={inputId} className={s.srOnly}>
          Search services
        </label>
        <input
          id={inputId}
          type="search"
          className={s.bigSearchInput}
          placeholder="Type a service, for example flu shot"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
        />
        {query && (
          <button type="button" className={s.iconButton} onClick={() => onQuery("")} aria-label="Clear search">
            <IconClose className={s.icon20} />
          </button>
        )}
      </div>

      <div className={s.chips} role="group" aria-label="Filter by category">
        <button type="button" className={s.chip} aria-pressed={categoryId === "all"} onClick={() => setCategoryId("all")}>
          {categoryId === "all" && <IconCheck className={s.icon16} />}
          All services
          <span className={s.chipCount}>{serviceCount}</span>
        </button>
        {categories.map((category) => (
          <button key={category.id} type="button" className={s.chip} aria-pressed={categoryId === category.id} onClick={() => setCategoryId(category.id)}>
            {categoryId === category.id && <IconCheck className={s.icon16} />}
            {category.name}
            <span className={s.chipCount}>{category.services.length}</span>
          </button>
        ))}
      </div>

      <p className={s.resultsTitle} aria-live="polite">
        Showing {plural(shown.length, "service")}
      </p>

      {shown.length === 0 ? (
        <div className={s.empty}>
          <p>No services match “{query.trim()}”{categoryId !== "all" ? " in this category" : ""}.</p>
          <button
            type="button"
            className={s.secondaryButton}
            onClick={() => {
              onQuery("");
              setCategoryId("all");
            }}
          >
            Show all services
          </button>
        </div>
      ) : (
        <ul className={s.serviceCards}>
          {shown.map((service) => (
            <li key={`${service.category.id}-${service.name}`} className={s.serviceCard}>
              <span className={s.serviceCardCat}>{service.category.name}</span>
              <span className={s.serviceCardName}>{service.name}</span>
              <span className={s.rowMeta}>
                <IconPin className={s.icon16} />
                Available at {plural(service.locations, "location")}
              </span>
              <button type="button" className={`${s.choose} ${s.chooseWide}`} aria-label={`Choose ${service.name}`}>
                Choose
                <IconArrowUpRight className={s.icon16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------- 5. kind of care first */

function KindsVariant() {
  const [groupId, setGroupId] = useState(groups[0].id);
  const group = groups.find((g) => g.id === groupId) ?? groups[0];

  return (
    <div className={s.kinds}>
      <p className={s.stepLabel}>1. What do you need?</p>
      <div className={s.kindGrid} role="group" aria-label="Kind of care">
        {groups.map((g) => {
          const selected = g.id === groupId;
          return (
            <button key={g.id} type="button" className={s.kindButton} aria-pressed={selected} onClick={() => setGroupId(g.id)}>
              <span className={s.kindTop}>
                <CategoryIcon groupId={g.id} large />
                <span className={s.kindCheck} aria-hidden="true">
                  {selected && <IconCheck className={s.icon16} />}
                </span>
              </span>
              <span className={s.kindName}>{g.name}</span>
              <span className={s.kindText}>{g.summary}</span>
              <span className={s.kindCount}>{plural(groupCount(g), "service")}</span>
            </button>
          );
        })}
      </div>

      <p className={s.stepLabel}>2. Choose your service</p>
      <div className={s.kindResults}>
        {group.categories.map((category) => (
          <div key={category.id} className={s.kindCategory}>
            {group.categories.length > 1 && (
              <div className={s.kindCategoryHead}>
                <h3 className={s.kindCategoryTitle}>{category.name}</h3>
                <p className={s.detailText}>{category.description}</p>
              </div>
            )}
            <ServiceRows services={category.services} columns />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ switch */

export function CatalogBody({
  variant,
  query,
  onQuery,
  display = "list",
}: {
  variant: CatalogVariant;
  query: string;
  onQuery: (value: string) => void;
  display?: ServiceDisplay;
}) {
  if (variant === "filter") return <FilterVariant query={query} onQuery={onQuery} />;
  if (query.trim()) return <SearchResults query={query} onClear={() => onQuery("")} display={display} />;
  if (variant === "accordion") return <AccordionVariant />;
  if (variant === "sidebar") return <SidebarVariant display={display} />;
  if (variant === "kinds") return <KindsVariant />;
  return <CardsVariant />;
}

