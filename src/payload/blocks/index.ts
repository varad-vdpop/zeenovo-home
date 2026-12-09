import type { Block } from "payload";
import { articlesBlocks } from "./articles";
import { homeBlocks } from "./home";
import { productPagesBlocks } from "./productPages";
import { provincesBlocks } from "./provinces";
import { sectionBlocks } from "./sections";

export const pageBlocks: Block[] = [...sectionBlocks, ...homeBlocks, ...productPagesBlocks, ...provincesBlocks, ...articlesBlocks];
