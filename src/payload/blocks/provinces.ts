import type { Block } from "payload";
import { provinceMaps } from "@/components/provinces/provinceMaps";
import { heading, link, paragraph, text } from "../fields";

export const provinceHero: Block = {
  slug: "provinceHero",
  interfaceName: "ProvinceHeroBlock",
  labels: { singular: "Province hero", plural: "Province heroes" },
  fields: [
    text("eyebrow"),
    heading(),
    paragraph("description"),
    link("primary", { required: true }),
    link("secondary"),
    {
      name: "map",
      type: "select",
      required: true,
      options: [{ label: "Ontario", value: "ontario" }, ...Object.entries(provinceMaps).map(([value, map]) => ({ label: map.name, value }))],
      admin: { description: "The province drawn beside the copy." },
    },
  ],
};

export const provinceReality: Block = {
  slug: "provinceReality",
  interfaceName: "ProvinceRealityBlock",
  labels: { singular: "Province reality", plural: "Province realities" },
  fields: [
    text("eyebrow"),
    text("title"),
    paragraph("side", { label: "Text beside the heading" }),
    { name: "items", type: "array", required: true, minRows: 3, maxRows: 3, fields: [text("title"), paragraph("text")] },
  ],
};

export const provincesBlocks: Block[] = [provinceHero, provinceReality];
