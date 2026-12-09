import type { GlobalConfig, TextFieldManyValidation } from "payload";
import { admins, signedIn } from "../access";

const emails: TextFieldManyValidation = (value) =>
  (value ?? []).every((address) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) || "Enter valid email addresses.";

export const SiteSettings: GlobalConfig<"site-settings"> = {
  slug: "site-settings",
  label: "Site settings",
  access: { read: signedIn, update: admins },
  fields: [
    {
      name: "formRecipients",
      type: "text",
      hasMany: true,
      validate: emails,
      admin: { description: "Who gets an email for every demo and contact form submission." },
    },
  ],
};
