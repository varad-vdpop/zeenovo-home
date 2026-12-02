// "Booked in a few minutes" walkthrough. Switched off for now (SHOW_STEPS in PharmacyLanding.tsx);
// kept so it can come back without a rebuild.

import s from "./landing.module.css";
import { allServices, chain } from "./data";
import { IconArrowRight, IconPin, IconSearch } from "./icons";

export function StepsSection() {
  const steps = [
    { title: "Find a service", text: "Search by name or browse by kind of care.", visual: <StepSearch /> },
    { title: "Pick a location", text: "See which pharmacies offer it and choose the nearest.", visual: <StepLocation /> },
    { title: "Book a time", text: "Choose a time that suits you and confirm online.", visual: <StepTime /> },
  ];

  return (
    <section className={s.steps}>
      <div className={s.sectionHead}>
        <h2 className={s.h2}>
          Booked in <span className={s.accent}>a few minutes.</span>
        </h2>
        <p className={s.sectionLead}>Find the service you need, pick the nearest location and book online.</p>
      </div>
      <ol className={s.stepTrack}>
        {steps.map((step, i) => (
          <li key={step.title} className={s.step}>
            <div className={s.stepStage}>{step.visual}</div>
            <div className={s.stepCopy}>
              <span className={s.stepIndex} aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className={s.h3}>{step.title}</h3>
                <p className={s.stepText}>{step.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function StepSearch() {
  const matches = allServices.filter((service) => /^(flu shot|high-dose flu)/i.test(service.name)).slice(0, 3);
  return (
    <div className={s.demoSearch} aria-hidden="true">
      <div className={s.demoField}>
        <IconSearch className={s.demoFieldIcon} />
        <span>Flu</span>
      </div>
      <ul className={s.demoList}>
        {matches.map((service, i) => (
          <li key={service.name} className={s.demoRow} data-active={i === 0 || undefined}>
            <span className={s.demoRowName}>{service.name}</span>
            <span className={s.demoRowMeta}>
              {service.locations} {service.locations === 1 ? "location" : "locations"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepLocation() {
  return (
    <div className={s.demoLocation} aria-hidden="true">
      <svg className={s.province} viewBox="0 0 200 300" fill="none">
        <path
          d="M8 6h184v288H86l-6-14-10-6-4-12-9-8-3-13-10-9-2-12-11-11-5-15-9-8-4-14-5-10V6Z"
          fill="var(--tint-2)"
          stroke="var(--brand)"
          strokeOpacity=".35"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="118" cy="128" r="14" fill="var(--brand)" opacity=".14" />
        <circle cx="118" cy="128" r="6" fill="var(--brand)" />
        <circle cx="104" cy="214" r="14" fill="var(--brand)" opacity=".14" />
        <circle cx="104" cy="214" r="6" fill="var(--brand)" />
      </svg>
      <div className={s.demoPicked}>
        <IconPin className={s.icon20} />
        <div>
          <b>Flu Shot</b>
          <span>
            Offered at {chain.pharmacies} locations in {chain.province}
          </span>
        </div>
      </div>
    </div>
  );
}

function StepTime() {
  const days = [
    { d: "Mon", n: 7 },
    { d: "Tue", n: 8 },
    { d: "Wed", n: 9 },
    { d: "Thu", n: 10 },
  ];
  const times = ["9:00", "9:30", "10:15", "11:00", "1:30", "2:45"];
  return (
    <div className={s.demoTime} aria-hidden="true">
      <div className={s.demoDays}>
        {days.map((day, i) => (
          <span key={day.d} className={s.demoDay} data-active={i === 1 || undefined}>
            <small>{day.d}</small>
            <b>{day.n}</b>
          </span>
        ))}
      </div>
      <div className={s.demoTimes}>
        {times.map((time, i) => (
          <span key={time} className={s.demoSlot} data-active={i === 2 || undefined}>
            {time}
          </span>
        ))}
      </div>
      <span className={s.demoConfirm}>
        Book Flu Shot
        <IconArrowRight className={s.icon16} />
      </span>
      <small className={s.demoNote}>Example times</small>
    </div>
  );
}
