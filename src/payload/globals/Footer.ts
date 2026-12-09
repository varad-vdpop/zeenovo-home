import type { GlobalConfig } from "payload";
import { anyone, signedIn } from "../access";
import { paragraph, text } from "../fields";
import { revalidateSiteAfterGlobalChange } from "../revalidate";

export const Footer: GlobalConfig<"footer"> = {
  slug: "footer",
  admin: { description: "The footer's own copy. Its link columns follow the navigation menus." },
  access: { read: anyone, update: signedIn },
  hooks: { afterChange: [revalidateSiteAfterGlobalChange] },
  fields: [
    paragraph("tagline"),
    { ...text("email"), admin: { description: "Shown under the demo button and linked as an email." } },
    text("loginsHeading", { label: "Logins column heading" }),
    text("copyright"),
  ],
};
