"use client";

import { useActionState, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import f from "./form.module.css";
import { submitForm, type FormState } from "./submitForm";
import type { FormBlock } from "./types";

// A form in the shadcn/ui style: the form's own title and description, labelled fields in two columns, checkboxes as
// bordered options and a full-width submit button.
const placeholders: Record<string, string> = { email: "you@yourpharmacy.ca", tel: "(416) 555-0100" };

/** A dropdown in the shadcn/ui style: a trigger showing the choice, and a list of options in a card that opens under
    it. Keyboard: arrows move, Enter or Space picks, Escape closes. A hidden input carries the value, and the form's
    own validation, for submitting. */
function Select({ name, options }: { name: string; options: string[] }) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const choose = (option: string) => { setValue(option); setOpen(false); trigger.current?.focus(); };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") { setOpen(false); return; }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) { setOpen(true); setActive(Math.max(0, options.indexOf(value))); return; }
      setActive((index) => (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    }
    if ((event.key === "Enter" || event.key === " ") && open) { event.preventDefault(); choose(options[active]); }
  };

  return <div className={f.selectRoot} ref={root}>
    <button ref={trigger} type="button" className={`${f.input} ${f.selectTrigger} ${value ? "" : f.placeholder}`} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
      onClick={() => { setOpen(!open); setActive(Math.max(0, options.indexOf(value))); }} onKeyDown={onKeyDown}>
      <span>{value || "Select"}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <input className={f.hiddenValue} name={name} value={value} required onChange={() => {}} tabIndex={-1} aria-hidden="true" onFocus={() => trigger.current?.focus()} />
    {open && <ul className={f.menu} id={listId} role="listbox" aria-label={name}>
      {options.map((option, index) => <li key={option} role="option" aria-selected={option === value}
        className={`${f.menuItem} ${index === active ? f.menuActive : ""}`} onPointerEnter={() => setActive(index)} onClick={() => choose(option)}>
        {option}
        {option === value && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>}
      </li>)}
    </ul>}
  </div>;
}

const idle: FormState = { status: "idle" };

export default function FormView({ block, pageId }: { block: FormBlock; pageId: number }) {
  const [state, action, pending] = useActionState(submitForm, idle);

  return <form className={f.card} action={action}>
    <input type="hidden" name="$page" value={pageId} />
    <input type="hidden" name="$block" value={block.id ?? ""} />
    <label className={f.trap} aria-hidden="true">Website<input name="$website" tabIndex={-1} autoComplete="off" /></label>
    <div className={f.cardHead}>
      <h2>{block.formTitle || "Your details"}</h2>
      {block.formDescription && <p>{block.formDescription}</p>}
    </div>
    <div className={f.fields}>
      {block.fields.map((field) => {
        if (field.blockType === "formChecks") {
          return <fieldset key={field.id ?? field.label} className={`${f.item} ${f.full}`}><legend className={f.label}>{field.label}</legend>
            <div className={f.options} style={{ marginTop: 8 }}>{field.options.map((option) => <label key={option} className={f.option}><input type="checkbox" name={field.label} value={option} />{option}</label>)}</div>
          </fieldset>;
        }
        const full = field.blockType === "formTextarea" || !field.half;
        const optional = field.blockType !== "formSelect" && Boolean(field.optional);
        const Wrapper = field.blockType === "formSelect" ? "div" : "label";
        return <Wrapper key={field.id ?? field.label} className={`${f.item} ${full ? f.full : ""}`}>
          <span className={f.label}>{field.label}{optional && <small>Optional</small>}</span>
          {field.blockType === "formSelect"
            ? <Select name={field.label} options={field.options} />
            : field.blockType === "formTextarea"
              ? <textarea className={`${f.input} ${f.textarea}`} name={field.label} required={!optional} />
              : <input className={f.input} type={field.kind} name={field.label} required={!optional} placeholder={placeholders[field.kind]} autoComplete={field.kind === "email" ? "email" : field.kind === "tel" ? "tel" : undefined} />}
        </Wrapper>;
      })}
    </div>
    {block.consent && <p className={f.consent}>{block.consent}</p>}
    {state.status === "error" && <p className={f.error} role="alert">{state.message}</p>}
    {state.status === "sent"
      ? <p className={f.sent} role="status"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>{block.success}</p>
      : <button className={f.submit} type="submit" disabled={pending}>{block.submit}</button>}
  </form>;
}
