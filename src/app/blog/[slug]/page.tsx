import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { shareMeta } from "@/lib/metadata";
import { BlockList } from "@/components/blocks/BlockPage";
import JournalCards from "./JournalCards";
import ArticleToc from "@/components/article/ArticleToc";
import { getPost, posts, type PostBlock } from "@/content/blog";
import styles from "@/components/article/article.module.css";

// One blog post: the back link on the left over the table of contents, and the title, description and byline on the
// right over the article, left-aligned. The table of contents follows the reader (desktop only). More posts and the
// closing call to action follow.

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return shareMeta({ title: `${post.title} | ZeeNovo Blog`, description: post.description });
}

function Block({ block }: { block: PostBlock }) {
  if (block.type === "list") return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
  if (block.type === "quote") return <blockquote>{block.text}</blockquote>;
  if (block.type === "image") return <figure className={styles.figure}>
    <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(max-width: 760px) 100vw, 720px" />
    {block.caption && <figcaption>{block.caption}</figcaption>}
  </figure>;
  return <p>{block.text}</p>;
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = posts.filter((other) => other.slug !== post.slug).slice(0, 3);

  return <main className={styles.page}>
    <header className={styles.head}>
      <Link className={styles.back} href="/blog"><span aria-hidden="true">‹</span>Blog</Link>
      <div className={styles.headCopy}>
        <h1>{post.title}</h1>
        <p className={styles.description}>{post.description}</p>
        <p className={styles.byline}>{post.author}<i aria-hidden="true">•</i>{post.date}<i aria-hidden="true">•</i>{post.category}<i aria-hidden="true">•</i>{post.readTime}</p>
      </div>
    </header>

    <div className={styles.layout}>
      <ArticleToc sections={post.sections.map(({ id, title }) => ({ id, title }))} />
      <article className={styles.body}>
        {post.sections.map((section) => <section key={section.id} id={section.id}>
          <h2>{section.title}</h2>
          {section.blocks.map((block, index) => <Block key={index} block={block} />)}
        </section>)}
      </article>
    </div>

    {more.length > 0 && <JournalCards title="More from the blog" posts={more} />}
    <BlockList blocks={[{ type: "cta", eyebrow: "Get started", title: "See ZeeNovo with / your own services.", action: { label: "Book a Demo", href: "/book-a-demo" } }]} />
  </main>;
}
