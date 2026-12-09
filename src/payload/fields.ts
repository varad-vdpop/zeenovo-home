import type { Field, GroupField, SelectField, TextField, TextareaField, UploadField } from "payload";
import { icons, tileIcons } from "@/components/blocks/media";

type Options = { required?: boolean; label?: string };

export const heading = (name = "title", { required = true, label }: Options = {}): TextField => ({
  name,
  label,
  type: "text",
  required,
  admin: { description: "Put “ / ” where the line should break on desktop." },
});

export const text = (name: string, { required = true, label }: Options = {}): TextField => ({ name, label, type: "text", required });

export const paragraph = (name: string, { required = true, label }: Options = {}): TextareaField => ({ name, label, type: "textarea", required });

export const textList = (name: string, { required = true, label }: Options = {}): TextField => ({ name, label, type: "text", hasMany: true, required });

export const link = (name: string, { required = false, label }: Options = {}): GroupField => ({
  name,
  label,
  type: "group",
  interfaceName: required ? "RequiredLinkField" : "LinkField",
  admin: required ? undefined : { description: "Leave both empty to hide it." },
  fields: [
    { name: "label", type: "text", required, admin: { width: "50%" } },
    { name: "href", label: "Link", type: "text", required, admin: { width: "50%" } },
  ],
});

export const image = (name: string, { required = true, label }: Options = {}): UploadField => ({ name, label, type: "upload", relationTo: "media", required });

const keysOf = <T extends object>(record: T) => Object.keys(record) as (keyof T & string)[];

export const icon = (name = "icon", { required = true, label }: Options = {}): SelectField => ({ name, label, type: "select", required, options: keysOf(icons) });

export const tileIcon = (name = "icon", { required = true, label }: Options = {}): SelectField => ({ name, label, type: "select", required, options: keysOf(tileIcons) });

export const sectionHead = ({ side = false }: { side?: boolean } = {}): Field[] => [
  text("eyebrow"),
  heading(),
  ...(side ? [paragraph("side", { required: false, label: "Text beside the heading" })] : []),
];
