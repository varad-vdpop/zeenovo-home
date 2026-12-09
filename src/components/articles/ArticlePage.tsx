import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";
import LivePreview from "@/components/cms/LivePreview";
import { BlockList } from "@/components/cms/Blocks";
import JournalIndex from "@/components/blocks/JournalIndex";
import { redirectOrNotFound } from "@/lib/cms";
import { shareMeta } from "@/lib/metadata";
import styles from "@/components/article/article.module.css";
import ArticleBody from "./ArticleBody";
import { articleCategories, articlePath } from "./categories";
import { articleCard, articleDate, findArticle, findBlog, publishedArticles } from "./data";

export async function articleMetadata(slug: string): Promise<Metadata> {
  const article = await findArticle(slug);
  return article ? shareMeta({ title: `${article.title} | ZeeNovo Blog`, description: article.description }) : {};
}

export default async function ArticlePage({ slug }: { slug: string }) {
  const article = await findArticle(slug);
  if (!article) return redirectOrNotFound(articlePath(slug));
  const [{ isEnabled: draft }, blog, more] = await Promise.all([draftMode(), findBlog(), publishedArticles({ except: article.id, limit: 3 })]);
  return <>
    {draft && <LivePreview />}
    <main className={styles.page}>
      <header className={styles.head}>
        <Link className={styles.back} href={blog.back.href}><span aria-hidden="true">‹</span>{blog.back.label}</Link>
        <div className={styles.headCopy}>
          <h1>{article.title}</h1>
          <p className={styles.description}>{article.description}</p>
          <p className={styles.byline}>{article.author}<i aria-hidden="true">•</i>{articleDate(article.date)}<i aria-hidden="true">•</i>{articleCategories[article.category]}<i aria-hidden="true">•</i>{article.readTime}</p>
        </div>
      </header>
      <ArticleBody body={article.body} />
      {more.length > 0 && <section className={styles.more}>
        <h2>{blog.moreTitle}</h2>
        <JournalIndex bare title="" description="" items={more.map(articleCard)} />
      </section>}
      <BlockList blocks={[{ blockType: "cta", ...blog.cta }]} pageId={article.id} />
    </main>
  </>;
}
