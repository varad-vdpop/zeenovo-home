import type { CollectionAfterChangeHook, CollectionConfig } from "payload";
import type { FormSubmission } from "@/payload-types";
import { admins, nobody, signedIn } from "../access";

const emailTeam: CollectionAfterChangeHook<FormSubmission> = async ({ doc, operation, req }) => {
  if (operation !== "create") return doc;
  const { formRecipients } = await req.payload.findGlobal({ slug: "site-settings", req });
  if (!formRecipients?.length) return doc;
  const answers = doc.answers?.map(({ question, answer }) => `${question}\n${answer || "(no answer)"}`).join("\n\n") ?? "";
  try {
    await req.payload.sendEmail({
      to: formRecipients,
      subject: `New ${doc.form} submission`,
      text: `${answers}\n\nSent from ${doc.path}`,
    });
  } catch (error) {
    req.payload.logger.error({ err: error, msg: `Saved form submission ${doc.id}, but the notification email failed` });
  }
  return doc;
};

export const FormSubmissions: CollectionConfig<"form-submissions"> = {
  slug: "form-submissions",
  admin: { useAsTitle: "form", defaultColumns: ["form", "path", "createdAt"] },
  access: { read: signedIn, create: nobody, update: nobody, delete: admins },
  hooks: { afterChange: [emailTeam] },
  fields: [
    { name: "form", type: "text", required: true },
    { name: "path", type: "text", required: true },
    {
      name: "answers",
      type: "array",
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea" },
      ],
    },
  ],
};
