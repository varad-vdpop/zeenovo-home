import type { Block } from "payload";
import { articleCategoryOptions } from "@/components/articles/categories";
import { paragraph, text } from "../fields";

export const articleIndex: Block = {
  slug: "articleIndex",
  interfaceName: "ArticleIndexBlock",
  labels: { singular: "Blog post index", plural: "Blog post indexes" },
  fields: [
    text("title"),
    paragraph("description"),
    { ...text("upcomingLabel", { label: "Label on upcoming posts" }), defaultValue: "Coming soon" },
    {
      name: "upcoming",
      label: "Upcoming posts",
      type: "array",
      admin: { description: "Cards after the published posts, for posts not written yet." },
      fields: [{ name: "category", type: "select", required: true, options: articleCategoryOptions }, text("title"), paragraph("text")],
    },
  ],
};

export const articlesBlocks: Block[] = [articleIndex];
