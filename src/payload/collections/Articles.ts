import { HeadingFeature, lexicalEditor, LinkFeature, UploadFeature } from "@payloadcms/richtext-lexical";
import type { CollectionConfig, TextFieldSingleValidation } from "payload";
import { articleCategoryOptions, articlePath } from "@/components/articles/categories";
import { publishedOrSignedIn, signedIn } from "../access";
import { paragraph, text } from "../fields";
import { previewPath } from "../preview";
import { rememberLiveArticle, revalidateArticleAfterChange, revalidateArticleAfterDelete } from "../revalidate";

const slugFormat: TextFieldSingleValidation = (value) =>
  typeof value === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value) ? true : "Use lowercase words joined by “-”, e.g. follow-up-by-exception.";

export const Articles: CollectionConfig<"articles"> = {
  slug: "articles",
  labels: { singular: "Blog post", plural: "Blog posts" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "date", "_status"],
    livePreview: { url: ({ data }) => (typeof data.slug === "string" ? previewPath(articlePath(data.slug)) : null) },
    preview: (doc) => (typeof doc.slug === "string" ? previewPath(articlePath(doc.slug)) : null),
  },
  defaultSort: "-date",
  versions: { drafts: { autosave: { interval: 400 }, validate: true }, maxPerDoc: 50 },
  access: { read: publishedOrSignedIn, create: signedIn, update: signedIn, delete: signedIn },
  hooks: { beforeChange: [rememberLiveArticle], afterChange: [revalidateArticleAfterChange], afterDelete: [revalidateArticleAfterDelete] },
  fields: [
    text("title"),
    { ...paragraph("description"), admin: { description: "Under the title, on the post's card and in search results." } },
    {
      name: "body",
      type: "richText",
      required: true,
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => [
          ...defaultFeatures,
          HeadingFeature({ enabledHeadingSizes: ["h2"] }),
          LinkFeature({ enabledCollections: ["pages", "articles"] }),
          UploadFeature({ collections: { media: { fields: [text("caption", { required: false })] } } }),
        ],
      }),
      admin: { description: "Each heading starts a section and an entry in the table of contents." },
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      validate: slugFormat,
      admin: { position: "sidebar", description: "The post's address after /blog/." },
    },
    { name: "category", type: "select", required: true, options: articleCategoryOptions, admin: { position: "sidebar" } },
    { ...text("author"), admin: { position: "sidebar" } },
    { name: "date", type: "date", required: true, index: true, admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } } },
    { ...text("readTime"), admin: { position: "sidebar", description: "e.g. 6 min read" } },
  ],
};
