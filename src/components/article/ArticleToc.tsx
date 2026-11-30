"use client";

import { useEffect, useState } from "react";
import styles from "./article.module.css";

/** The article's table of contents, on the left of the text on desktops, with the section being read marked. Hidden on
    phones, as on the reference blog. */
export default function ArticleToc({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    // The current section is the last one whose heading has reached the top of the screen; at the end of the page,
    // the last section.
    const update = () => {
      let current = targets[0]?.id;
      for (const el of targets) if (el.getBoundingClientRect().top <= 140) current = el.id;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = targets[targets.length - 1]?.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [sections]);

  return <nav className={styles.toc} aria-label="Table of contents">
    <p>Table of contents</p>
    <ol>{sections.map(({ id, title }) => <li key={id}>
      <a href={`#${id}`} aria-current={id === active ? "true" : undefined} className={id === active ? styles.tocOn : undefined}>{title}</a>
    </li>)}</ol>
  </nav>;
}
