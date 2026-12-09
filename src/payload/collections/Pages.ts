import type { CollectionConfig, TextFieldSingleValidation } from "payload";
import { publishedOrSignedIn, signedIn } from "../access";
import { pageBlocks } from "../blocks";
import { paragraph, text } from "../fields";
import { rememberLivePage, revalidatePageAfterChange, revalidatePageAfterDelete } from "../revalidate";
import { previewPath } from "../preview";

const reservedPaths = ["/admin", "/api", "/next", "/blog/", "/hero-playground", "/logo-animation-playground", "/test-pharmacy-landing-page"];

const pathFormat: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string" || !/^\/([a-z0-9]+(-[a-z0-9]+)*(\/[a-z0-9]+(-[a-z0-9]+)*)*)?$/.test(value)) {
    return "Start with “/” and use lowercase words joined by “-”, e.g. /products/clinical.";
  }
  const reserved = reservedPaths.find((prefix) => value === prefix || value.startsWith(prefix.endsWith("/") ? prefix : `${prefix}/`));
  return reserved ? `${reserved} is used by the site itself. Choose another address.` : true;
};

export const pageTemplates = [
  { label: "Standard", value: "default" },
  { label: "Home", value: "home" },
  { label: "Province", value: "province" },
] as const;

export const Pages: CollectionConfig<"pages"> = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "path", "_status", "updatedAt"],
    livePreview: { url: ({ data }) => (typeof data.path === "string" ? previewPath(data.path) : null) },
    preview: (doc) => (typeof doc.path === "string" ? previewPath(doc.path) : null),
  },
  versions: { drafts: { autosave: { interval: 400 }, validate: true }, maxPerDoc: 50 },
  access: { read: publishedOrSignedIn, create: signedIn, update: signedIn, delete: signedIn },
  hooks: { beforeChange: [rememberLivePage], afterChange: [revalidatePageAfterChange], afterDelete: [revalidatePageAfterDelete] },
  fields: [
    text("title"),
    {
      name: "path",
      type: "text",
      required: true,
      unique: true,
      index: true,
      validate: pathFormat,
      admin: { position: "sidebar", description: "The page address, e.g. /products/clinical. The home page is /." },
    },
    {
      name: "template",
      type: "select",
      required: true,
      defaultValue: "default",
      options: [...pageTemplates],
      admin: { position: "sidebar", description: "The page frame the sections sit in." },
    },
    {
      name: "gutter",
      type: "number",
      admin: { position: "sidebar", description: "Content edge in pixels, when the sections reuse a design with its own edge. Default 64." },
    },
    {
      type: "tabs",
      tabs: [
        { label: "Sections", fields: [{ name: "layout", type: "blocks", required: true, blocks: pageBlocks }] },
        {
          label: "SEO",
          name: "meta",
          fields: [
            { ...text("title"), admin: { description: "Browser tab and search result title." } },
            { ...paragraph("description"), admin: { description: "Search result and share card description." } },
          ],
        },
      ],
    },
  ],
};
