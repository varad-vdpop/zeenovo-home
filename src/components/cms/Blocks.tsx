import { Fragment, type CSSProperties } from "react";
import { sectionRenderers } from "@/components/blocks/BlockPage";
import type * as T from "@/components/blocks/types";
import { articlesRenderers } from "@/components/articles/renderers";
import { homeRenderers } from "@/components/home/renderers";
import { productPagesRenderers } from "@/components/productPages/renderers";
import { provincesRenderers } from "@/components/provinces/renderers";
import c from "@/components/blocks/styles/clinical.module.css";
import m from "@/components/blocks/styles/minorAilments.module.css";
import i from "@/components/blocks/styles/independentPharmacies.module.css";
import docStyles from "@/components/article/article.module.css";

const renderers: T.Renderers = { ...sectionRenderers, ...homeRenderers, ...productPagesRenderers, ...provincesRenderers, ...articlesRenderers };

function renderBlock<K extends T.BlockType>(block: T.BlockOf<K>, context: T.BlockContext) {
  const render = renderers[block.blockType as K] as T.Renderers[K];
  return <Fragment key={block.id ?? context.index}>{render(block, context)}</Fragment>;
}

export function BlockList({ blocks, pageId }: { blocks: T.Block[]; pageId: number }) {
  return <>{blocks.map((block, index) => renderBlock(block, { index, pageId }))}</>;
}

export type TemplatePage = Pick<T.Page, "id" | "layout" | "gutter">;

export function StandardPage({ page }: { page: TemplatePage }) {
  const documentPage = page.layout.some((block) => block.blockType === "document");
  return <main className={`${c.page} ${m.page} ${i.page} ${documentPage ? docStyles.documentPage : ""}`} style={{ "--section-max": "1312px", ...(page.gutter ? { "--block-gutter": `${page.gutter}px` } : {}) } as CSSProperties}>
    <BlockList blocks={page.layout} pageId={page.id} />
  </main>;
}
