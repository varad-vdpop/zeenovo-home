import { notFound } from "next/navigation";
import { shareMeta } from "@/lib/metadata";
import ArticlePage from "@/components/article/ArticlePage";
import { getResource, resourceSections, type ResourceSection } from "@/content/resources";
import type { CtaBlock } from "@/components/blocks/types";

// The pieces each /resources/<section>/[slug] route needs: its static params, its metadata and the page itself.

export function resourceParams(section: ResourceSection) {
  return resourceSections[section].articles.map((article) => ({ slug: article.slug }));
}

export async function resourceMetadata(section: ResourceSection, params: Promise<{ slug: string }>) {
  const article = getResource(section, (await params).slug);
  if (!article) return {};
  return shareMeta({ title: `${article.title} | ZeeNovo ${resourceSections[section].label}`, description: article.description });
}

const demo: CtaBlock = { type: "cta", eyebrow: "Get started", title: "See ZeeNovo with / your own services.", action: { label: "Book a Demo", href: "/book-a-demo" } };
const earlyAccess: CtaBlock = { type: "cta", eyebrow: "Early access", title: "Ask about / early access.", action: { label: "Ask About Early Access", href: "/company/contact" } };

export default async function ResourceArticle({ section, params }: { section: ResourceSection; params: Promise<{ slug: string }> }) {
  const article = getResource(section, (await params).slug);
  if (!article) notFound();
  const { label, more, articles } = resourceSections[section];
  const others = articles.filter((other) => other.slug !== article.slug).slice(0, 3);

  return <ArticlePage
    back={{ href: `/resources/${section}`, label }}
    title={article.title}
    description={article.description}
    byline={article.byline}
    sections={article.sections}
    more={{ title: more, items: others.map((other) => ({ tag: other.tag, title: other.title, text: other.description, href: `/resources/${section}/${other.slug}` })) }}
    cta={section === "roadmap" ? earlyAccess : demo}
  />;
}
