import type { GlobalConfig } from "payload";
import { anyone, signedIn } from "../access";
import { link, text } from "../fields";
import { revalidateSiteAfterGlobalChange } from "../revalidate";

export const Navigation: GlobalConfig<"navigation"> = {
  slug: "navigation",
  admin: { description: "The menu bar, the mobile menu and the footer link columns." },
  access: { read: anyone, update: signedIn },
  hooks: { afterChange: [revalidateSiteAfterGlobalChange] },
  fields: [
    {
      name: "menus",
      type: "array",
      required: true,
      admin: { description: "Menus in the bar, left to right. A menu without sections is a plain link." },
      fields: [
        text("label"),
        { ...text("href", { label: "Link" }), admin: { description: "Where the menu's own link goes, e.g. /products." } },
        {
          name: "sections",
          type: "array",
          fields: [
            text("label"),
            {
              name: "links",
              type: "array",
              required: true,
              fields: [
                text("label"),
                text("href", { label: "Link" }),
                { name: "badge", type: "select", options: ["Early access", "Launching soon", "Coming soon"] },
              ],
            },
          ],
        },
      ],
    },
    link("demo", { required: true, label: "Book a demo button" }),
    {
      name: "accounts",
      type: "group",
      admin: { description: "Sign-in and sign-up links in the menu bar and the footer's Logins column." },
      fields: [
        link("signup", { required: true, label: "Start free trial" }),
        link("patient", { required: true, label: "Patient login" }),
        link("pharmacy", { required: true, label: "Pharmacy login" }),
        link("assure", { required: true, label: "Assure login" }),
      ],
    },
  ],
};
