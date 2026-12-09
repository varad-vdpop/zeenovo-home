import type { ReactNode } from "react";
import type { Media, Page } from "@/payload-types";

export type * from "@/payload-types";

export type Block = Page["layout"][number];
export type BlockType = Block["blockType"];
export type BlockOf<K extends BlockType> = Extract<Block, { blockType: K }>;

export type AreaPrefix = "home" | "clinical" | "minorAilments" | "independent" | "incident" | "province" | "article";
export type AreaBlockType<P extends AreaPrefix> = Extract<BlockType, `${P}${Uppercase<string>}${string}`>;
export type SectionBlockType = Exclude<BlockType, AreaBlockType<AreaPrefix>>;

export type BlockContext = { index: number; pageId: number };
export type Renderers<K extends BlockType = BlockType> = { [P in K]: (block: BlockOf<P>, context: BlockContext) => ReactNode };

export type Link = { label: string; href: string };

export function presentLink(link: { label?: string | null; href?: string | null } | null | undefined): Link | undefined {
  return link?.label && link.href ? { label: link.label, href: link.href } : undefined;
}

export function populated<T extends { id: number }>(value: number | T): T;
export function populated<T extends { id: number }>(value: number | T | null | undefined): T | undefined;
export function populated<T extends { id: number }>(value: number | T | null | undefined): T | undefined {
  if (typeof value === "number") throw new Error(`Relationship ${value} was not populated. Query the page with a higher depth.`);
  return value ?? undefined;
}

export type ImageSource = { src: string; width: number; height: number; alt: string };

export function imageOf(media: number | Media): ImageSource;
export function imageOf(media: number | Media | null | undefined): ImageSource | undefined;
export function imageOf(media: number | Media | null | undefined): ImageSource | undefined {
  const doc = populated(media);
  if (!doc) return undefined;
  if (!doc.url || !doc.width || !doc.height) throw new Error(`Media ${doc.id} has no file or size.`);
  return { src: doc.url, width: doc.width, height: doc.height, alt: doc.alt };
}
