import { sql } from "@payloadcms/db-postgres";
import type { CollectionAfterChangeHook, CollectionConfig } from "payload";
import { anyone, signedIn } from "../access";
import { refuseDeletingWhileUsed } from "../inUse";
import { revalidateSite, revalidateSiteAfterDelete } from "../revalidate";

const refuseDeletingUsedMedia = refuseDeletingWhileUsed(
  "media",
  "This image is used on the site. Replace it there before deleting it.",
  (id) => sql`select 1 from articles where jsonb_path_exists(body, '$.** ? (@.type == "upload" && @.relationTo == "media" && @.value == $id)', jsonb_build_object('id', ${id}::int)) limit 1`,
);

const revalidateReplacedMedia: CollectionAfterChangeHook = ({ doc, operation, req }) => (operation === "create" ? doc : revalidateSite({ doc, req }));

export const Media: CollectionConfig<"media"> = {
  slug: "media",
  admin: { useAsTitle: "alt", defaultColumns: ["filename", "alt", "updatedAt"] },
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  upload: { mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif", "image/svg+xml"], focalPoint: false, crop: false },
  hooks: { beforeDelete: [refuseDeletingUsedMedia], afterChange: [revalidateReplacedMedia], afterDelete: [revalidateSiteAfterDelete] },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: { description: "What the image shows, for screen readers." },
    },
  ],
};
