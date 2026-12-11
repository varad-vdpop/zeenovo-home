import { notFound } from "next/navigation";
import { shareMeta } from "@/lib/metadata";
import ArticlePage from "@/components/article/ArticlePage";
import { getPost, posts } from "@/content/blog";

// One blog post, laid out by ArticlePage. Other posts and the closing call to action follow.

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return shareMeta({ title: `${post.title} | ZeeNovo Blog`, description: post.description });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = posts.filter((other) => other.slug !== post.slug).slice(0, 3);

  return <ArticlePage
    back={{ href: "/blog", label: "Blog" }}
    title={post.title}
    description={post.description}
    byline={[post.author, post.date, post.category, post.readTime]}
    sections={post.sections}
    more={{ title: "More from the blog", items: more.map((other) => ({ tag: other.category, title: other.title, text: other.description, meta: `${other.author} · ${other.date}`, href: `/blog/${other.slug}` })) }}
    cta={{ type: "cta", eyebrow: "Get started", title: "See ZeeNovo with / your own services.", action: { label: "Book a Demo", href: "/book-a-demo" } }}
  />;
}
