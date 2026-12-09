import type { Page } from "@/components/blocks/types";
import { companyPages } from "./legacy/pages/company";
import { platformPages } from "./legacy/pages/platform";
import { productPages } from "./legacy/pages/products";
import { solutionPages } from "./legacy/pages/solutions";
import type { PageContent } from "./legacy/types";
import { toBlock, type Seeders } from "./transform";

export type PageSeed = Pick<Page, "title" | "path" | "template" | "gutter" | "layout" | "meta">;

export async function fromLegacy(path: string, page: PageContent, seeders: Seeders): Promise<PageSeed> {
  const layout = [];
  for (const block of page.blocks) layout.push(await toBlock(block, seeders));
  return { title: page.meta.title.split(" | ")[0], path, template: "default", gutter: page.gutter, layout, meta: page.meta };
}

export async function blockPages(seeders: Seeders): Promise<PageSeed[]> {
  const legacy: [string, PageContent][] = [
    ...Object.entries({ ...platformPages, ...productPages, ...solutionPages, ...companyPages }),
  ];
  const pages: PageSeed[] = [];
  for (const [path, page] of legacy) pages.push(await fromLegacy(path, page, seeders));
  return pages;
}
