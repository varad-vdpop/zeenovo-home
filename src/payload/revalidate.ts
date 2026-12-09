import { revalidatePath } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionBeforeChangeHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from "payload";
import { articlePath } from "@/components/articles/categories";
import type { Article, Page, Redirect } from "@/payload-types";

export type RevalidateContext = { skipRevalidate?: boolean };

const skip = (req: PayloadRequest) => req.context.skipRevalidate === true;

export const revalidateSite = <T>({ doc, req }: { doc: T; req: PayloadRequest }): T => {
  if (!skip(req)) revalidatePath("/", "layout");
  return doc;
};

export const revalidateSiteAfterChange: CollectionAfterChangeHook = revalidateSite;
export const revalidateSiteAfterDelete: CollectionAfterDeleteHook = revalidateSite;
export const revalidateSiteAfterGlobalChange: GlobalAfterChangeHook = revalidateSite;

type Versioned = "pages" | "articles";

async function livePath(req: PayloadRequest, collection: Versioned, id: number) {
  const options = { id, depth: 0, draft: false, overrideAccess: true, disableErrors: true, req } as const;
  if (collection === "pages") {
    const doc = await req.payload.findByID({ collection, ...options, select: { path: true, _status: true } });
    return doc?._status === "published" ? doc.path : undefined;
  }
  const doc = await req.payload.findByID({ collection, ...options, select: { slug: true, _status: true } });
  return doc?._status === "published" ? articlePath(doc.slug) : undefined;
}

const contextKey = (collection: Versioned, id: number) => `livePath:${collection}:${id}`;

const rememberLivePath = (collection: Versioned): CollectionBeforeChangeHook => async ({ data, originalDoc, operation, req }) => {
  if (operation !== "update" || !originalDoc || skip(req)) return data;
  const path = await livePath(req, collection, originalDoc.id);
  req.context[contextKey(collection, originalDoc.id)] = path;
  return data;
};

async function changedLivePaths(req: PayloadRequest, collection: Versioned, doc: { id: number; _status?: "draft" | "published" | null }) {
  const before = req.context[contextKey(collection, doc.id)];
  const after = await livePath(req, collection, doc.id);
  const paths = new Set<string>();
  if (doc._status === "published" && after) paths.add(after);
  if (typeof before === "string" && before !== after) paths.add(before);
  return paths;
}

export const rememberLivePage = rememberLivePath("pages");
export const rememberLiveArticle = rememberLivePath("articles");

export const revalidatePageAfterChange: CollectionAfterChangeHook<Page> = async ({ doc, req }) => {
  if (!skip(req)) (await changedLivePaths(req, "pages", doc)).forEach((path) => revalidatePath(path));
  return doc;
};

export const revalidatePageAfterDelete: CollectionAfterDeleteHook<Page> = ({ doc, req }) => {
  if (!skip(req)) revalidatePath(doc.path);
  return doc;
};

const revalidateArticleListings = async (req: PayloadRequest) => {
  revalidatePath("/blog/[slug]", "page");
  const { docs } = await req.payload.find({ collection: "pages", where: { "layout.blockType": { equals: "articleIndex" } }, select: { path: true }, depth: 0, pagination: false, req });
  docs.forEach((page) => revalidatePath(page.path));
};

export const revalidateArticleAfterChange: CollectionAfterChangeHook<Article> = async ({ doc, req }) => {
  if (!skip(req) && (await changedLivePaths(req, "articles", doc)).size > 0) await revalidateArticleListings(req);
  return doc;
};

export const revalidateArticleAfterDelete: CollectionAfterDeleteHook<Article> = async ({ doc, req }) => {
  if (!skip(req)) await revalidateArticleListings(req);
  return doc;
};

export const revalidateArticlePagesAfterGlobalChange: GlobalAfterChangeHook = ({ doc, req }) => {
  if (!skip(req)) revalidatePath("/blog/[slug]", "page");
  return doc;
};

export const revalidateRedirectAfterChange: CollectionAfterChangeHook<Redirect> = ({ doc, previousDoc, req }) => {
  if (!skip(req)) new Set([doc.from, previousDoc?.from].filter((from) => from !== undefined)).forEach((from) => revalidatePath(from));
  return doc;
};

export const revalidateRedirectAfterDelete: CollectionAfterDeleteHook<Redirect> = ({ doc, req }) => {
  if (!skip(req)) revalidatePath(doc.from);
  return doc;
};
