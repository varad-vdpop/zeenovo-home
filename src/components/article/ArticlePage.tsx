import Image from "next/image";
import Link from "next/link";
import { BlockList } from "@/components/blocks/BlockPage";
import JournalIndex, { type JournalItem } from "@/components/blocks/JournalIndex";
import ArticleToc from "@/components/article/ArticleToc";
import type { ArticleBlock, ArticleSection } from "@/content/article";
import type { CtaBlock } from "@/components/blocks/types";
import styles from "@/components/article/article.module.css";

// One article page, shared by the blog, guides, case studies, changelog and roadmap: the back link on the left over the
// table of contents, and the title, description and byline on the right over the article, left-aligned. The table of
// contents follows the reader (desktop only). More articles from the same section and the closing call to action follow.

function Block({ block }: { block: ArticleBlock }) {
  if (block.type === "list") return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
  if (block.type === "steps") return <ol>{block.items.map((item) => <li key={item}>{item}</li>)}</ol>;
  if (block.type === "quote") return <blockquote>{block.text}</blockquote>;
  if (block.type === "image") return <figure className={styles.figure}>
    <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(max-width: 760px) 100vw, 720px" />
    {block.caption && <figcaption>{block.caption}</figcaption>}
  </figure>;
  return <p>{block.text}</p>;
}

export default function ArticlePage({ back, title, description, byline, sections, more, cta }: {
  back: { href: string; label: string };
  title: string;
  description: string;
  byline: string[];
  sections: ArticleSection[];
  more?: { title: string; items: JournalItem[] };
  cta: CtaBlock;
}) {
  return <main className={styles.page}>
    <header className={styles.head}>
      <Link className={styles.back} href={back.href}><span aria-hidden="true">‹</span>{back.label}</Link>
      <div className={styles.headCopy}>
        <h1>{title}</h1>
        <p className={styles.description}>{description}</p>
        {/* Each dot travels with the part after it, so a line never ends on a dot. */}
        <p className={styles.byline}>{byline.map((part, index) => <span key={part}>{index > 0 && <i aria-hidden="true">•</i>}{part}</span>)}</p>
      </div>
    </header>

    <div className={styles.layout}>
      <ArticleToc sections={sections.map(({ id, title }) => ({ id, title }))} />
      <article className={styles.body}>
        {sections.map((section) => <section key={section.id} id={section.id}>
          <h2>{section.title}</h2>
          {section.blocks.map((block, index) => <Block key={index} block={block} />)}
        </section>)}
      </article>
    </div>

    {more && more.items.length > 0 && <section className={styles.more}>
      <h2>{more.title}</h2>
      <JournalIndex bare title="" description="" items={more.items} />
    </section>}
    <BlockList blocks={[cta]} />
  </main>;
}
