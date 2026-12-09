import type { GlobalConfig } from "payload";
import { anyone, signedIn } from "../access";
import { cta } from "../blocks/sections";
import { link, text } from "../fields";
import { revalidateArticlePagesAfterGlobalChange } from "../revalidate";

export const Blog: GlobalConfig<"blog"> = {
  slug: "blog",
  label: "Blog posts",
  admin: { description: "Copy around every blog post." },
  access: { read: anyone, update: signedIn },
  hooks: { afterChange: [revalidateArticlePagesAfterGlobalChange] },
  fields: [
    { ...link("back", { required: true, label: "Back link" }), admin: { description: "Above the title." } },
    text("moreTitle", { label: "Heading over more posts" }),
    { name: "cta", label: "Call to action", type: "group", fields: cta.fields },
  ],
};
