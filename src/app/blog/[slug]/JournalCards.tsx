import JournalIndex from "@/components/blocks/JournalIndex";
import type { Post } from "@/content/blog";
import styles from "@/components/article/article.module.css";

/** Other posts under the article, as the same cards the blog index uses. */
export default function JournalCards({ title, posts }: { title: string; posts: Post[] }) {
  return <section className={styles.more}>
    <h2>{title}</h2>
    <JournalIndex bare title="" description="" items={posts.map((post) => ({ tag: post.category, title: post.title, text: post.description, meta: `${post.author} · ${post.date}`, href: `/blog/${post.slug}` }))} />
  </section>;
}
