import { art, people } from "./legacy/media";
import type * as Legacy from "./legacy/types";
import type { Block, FormBlock } from "@/components/blocks/types";
import { productsGrid } from "./home";
import type { UploadMedia } from "./media";

export type FeatureIds = ReadonlyMap<string, number>;
export type Seeders = { media: UploadMedia; features: FeatureIds };

function featureId(features: FeatureIds, key: string) {
  const id = features.get(key);
  if (id === undefined) throw new Error(`Unknown feature "${key}" in the legacy content.`);
  return id;
}

function formField(field: Legacy.FormField): FormBlock["fields"][number] {
  switch (field.kind) {
    case "select": return { blockType: "formSelect", label: field.label, options: field.options, half: field.half };
    case "checks": return { blockType: "formChecks", label: field.label, options: field.options };
    case "textarea": return { blockType: "formTextarea", label: field.label, optional: field.optional };
    default: return { blockType: "formInput", label: field.label, kind: field.kind, optional: field.optional, half: field.half };
  }
}

export async function toBlock(block: Legacy.Block, { media, features }: Seeders): Promise<Block> {
  switch (block.type) {
    case "hero": {
      const { type, person, ...rest } = block;
      return { ...rest, blockType: type, person: person ? await media(people[person].src, "Pharmacist") : undefined };
    }
    case "solutionHero": {
      const { type, person, ...rest } = block;
      return { ...rest, blockType: type, person: await media(people[person].src, "Pharmacist") };
    }
    case "features": {
      const { type, art: key, artAlt: alt, ...rest } = block;
      if (block.ui) return { ...rest, blockType: type };
      if (key === "voicePhone" && block.variant === "followup") return { ...rest, blockType: type, ui: "voicePhone" };
      return { ...rest, blockType: type, art: await media(art[key].src, alt) };
    }
    case "reality": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type, items: [...rest.items] };
    }
    case "pricing": {
      const { type, compare, ...rest } = block;
      return {
        ...rest,
        blockType: type,
        compareLink: "Compare all features",
        addonsTag: "Add-ons",
        compareTitle: "Compare plans",
        compare: compare.map((group) => ({
          title: group.title,
          rows: group.rows.map((row) => ({ label: row.label, values: row.values.map((value) => (value === true ? "yes" : value === false ? "no" : value)) })),
        })),
      };
    }
    case "form": {
      const { type, fields, ...rest } = block;
      return { ...rest, blockType: type, fields: fields.map(formField) };
    }
    case "table": {
      const { type, rows, ...rest } = block;
      return { ...rest, blockType: type, rows: rows.map((cells) => ({ cells })) };
    }
    case "document": {
      const { type, sections, ...rest } = block;
      return {
        ...rest,
        blockType: type,
        sections: sections.map(({ table, ...section }) => ({ ...section, table: table && { columns: table.columns, rows: table.rows.map((cells) => ({ cells })) } })),
      };
    }
    case "featureIndex": {
      const { type, groups, wording, art: _art, artAlt: _artAlt, ...rest } = block;
      return {
        ...rest,
        blockType: type,
        groups: groups.map(({ ids, ...group }) => ({ ...group, features: ids.map((id) => featureId(features, id)) })),
        wording: Object.entries(wording ?? {}).map(([id, text]) => ({ feature: featureId(features, id), text })),
      };
    }
    case "cards": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "twoCard": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "wave": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "steps": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "productsGrid":
      return productsGrid(block.title, media);
    case "cta": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "callout": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "facts": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "journal": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "list": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "legal": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "evidence": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "versus": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "compare": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type };
    }
    case "roi":
      return {
        blockType: "roi",
        eyebrow: "ROI calculator",
        title: "Your numbers. / Your estimate.",
        description: "Every assumption can be edited. The estimate updates as you type.",
        inputsTitle: "Your pharmacy",
        inputs: {
          visits: { label: "Minor ailment visits per month", value: 40 },
          fee: { label: "Fee per assessment (C$)", value: 19 },
          vaccinations: { label: "Vaccinations per month", value: 120 },
          incidents: { label: "Incident reports per month", value: 6 },
          hourlyCost: { label: "Staff cost per hour (C$)", value: 55 },
          minutesPerService: { label: "Minutes saved per clinical service", value: 8 },
          minutesPerIncident: { label: "Minutes saved per incident report", value: 15 },
          minutesPerVisit: { label: "Minutes per additional visit", value: 20 },
        },
        planLabel: "Plan",
        plans: [
          { name: "Clinical", monthly: 29.99, clinical: true, assure: false },
          { name: "Assure", monthly: 19.99, clinical: false, assure: true },
          { name: "Combo", monthly: 44.99, clinical: true, assure: true, preselected: true },
        ],
        assumptionsNote: "The minutes fields are assumptions. Change them to match your own workflow.",
        resultsTitle: "Your monthly estimate",
        results: {
          hoursSaved: "Staff hours saved",
          timeValue: "Value of time saved",
          extraVisits: "Additional visits possible",
          extraRevenue: "Estimated additional clinical revenue",
          cost: "ZeeNovo cost",
          net: "Estimated net monthly value",
        },
        disclaimer: "This estimate uses the numbers and assumptions you entered. It is not a guarantee of revenue. Funded rates and eligibility vary by province.",
      };
    case "faq": {
      const { type, ...rest } = block;
      return { ...rest, blockType: type, prompt: "Have a question that is not here? Ask our team.", contact: { label: "Contact us", href: "/company/contact" } };
    }
  }
}
