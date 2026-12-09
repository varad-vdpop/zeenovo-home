import type { CollectionConfig } from "payload";
import { anyone, signedIn } from "../access";
import { paragraph, text, tileIcon } from "../fields";
import { refuseDeletingWhileUsed } from "../inUse";
import { revalidateSiteAfterChange, revalidateSiteAfterDelete } from "../revalidate";
import { sceneKeys } from "@/components/sceneKeys";

export const Features: CollectionConfig<"features"> = {
  slug: "features",
  admin: { useAsTitle: "title", defaultColumns: ["title", "screen", "updatedAt"], description: "The product feature catalogue. Feature sections on pages pick from it." },
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  hooks: {
    beforeDelete: [refuseDeletingWhileUsed("features", "This feature is shown on a page. Remove it from those sections before deleting it.")],
    afterChange: [revalidateSiteAfterChange],
    afterDelete: [revalidateSiteAfterDelete],
  },
  fields: [
    text("title"),
    paragraph("text"),
    tileIcon(),
    {
      name: "screen",
      type: "select",
      options: [...sceneKeys],
      admin: { position: "sidebar", description: "The product screen this feature shows in a feature grid. Leave empty if it has none." },
    },
  ],
};
