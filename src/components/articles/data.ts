import { draftMode } from "next/headers";
import { cache } from "react";
import type { JournalItem } from "@/components/blocks/JournalIndex";
import { payloadClient } from "@/lib/cms";
import type { Article } from "@/payload-types";
import { articleCategories, articlePath } from "./categories";

export const findArticle = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode();
  const payload = await payloadClient();
  const { docs } = await payload.find({ collection: "articles", where: { slug: { equals: slug } }, depth: 1, limit: 1, pagination: false, draft, overrideAccess: draft });
  return docs.at(0);
});

export const findBlog = cache(async () => (await payloadClient()).findGlobal({ slug: "blog" }));

export async function publishedArticles({ except, limit }: { except?: number; limit?: number } = {}) {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "articles",
    where: except === undefined ? undefined : { id: { not_equals: except } },
    select: { title: true, slug: true, description: true, category: true, author: true, date: true },
    sort: "-date",
    depth: 0,
    limit: limit ?? 0,
    overrideAccess: false,
  });
  return docs;
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const articleDate = (date: string) => dateFormat.format(new Date(date));

export function articleCard(article: Pick<Article, "title" | "slug" | "description" | "category" | "author" | "date">): JournalItem {
  return { tag: articleCategories[article.category], title: article.title, text: article.description, meta: `${article.author} · ${articleDate(article.date)}`, href: articlePath(article.slug) };
}
