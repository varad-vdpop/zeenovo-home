import type { DocumentBlock } from "@/components/blocks/types";
import ArticleToc from "./ArticleToc";
import { linkEmails } from "@/components/blocks/lines";
import styles from "./article.module.css";

// Privacy, terms, accessibility, the data processing agreement and sub-processors, laid out like a blog post: a left-aligned
// header with its pill, then the table of contents on the left and the text on the right. Phones get no table of contents.

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function DocumentView({ block }: { block: DocumentBlock }) {
  const sections = block.sections.map((section) => ({ ...section, id: slug(section.title) }));
  return <div className={styles.document}>
    <header className={styles.docHead}>
      <span className="tag"><span aria-hidden="true">★</span>Trust and legal</span>
      <h1>{block.title}</h1>
      <p className={styles.description}>{block.description}</p>
      {block.updated && <p className={styles.byline}>Last updated {block.updated}</p>}
    </header>

    <div className={styles.layout}>
      <ArticleToc sections={sections.map(({ id, title }) => ({ id, title }))} />
      <article className={styles.body}>
        {block.intro && <p className={styles.lead}>{linkEmails(block.intro)}</p>}
        {block.summary?.length ? <div className={styles.summary}>
          <strong>In plain language</strong>
          <ul>{block.summary.map((line) => <li key={line}>{line}</li>)}</ul>
        </div> : null}
        {sections.map((section) => <section key={section.id} id={section.id}>
          <h2>{section.title}</h2>
          {section.body && <p>{linkEmails(section.body)}</p>}
          {section.list?.length ? <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul> : null}
          {section.table?.columns?.length && section.table.rows?.length ? <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr>{section.table.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
              <tbody>{section.table.rows.map((row) => <tr key={row.id ?? row.cells.join("|")}>{row.cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div> : null}
        </section>)}
        {block.note && <p className={styles.note}>{block.note}</p>}
      </article>
    </div>
  </div>;
}
