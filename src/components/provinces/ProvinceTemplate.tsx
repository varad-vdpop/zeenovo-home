import type { CSSProperties } from "react";
import { BlockList, type TemplatePage } from "@/components/cms/Blocks";
import OntarioMotion from "./OntarioMotion";
import styles from "./province.module.css";

export default function ProvinceTemplate({ page }: { page: TemplatePage }) {
  return <main className={styles.page} data-ontario-page style={{ "--block-gutter": "77px" } as CSSProperties}>
    <OntarioMotion />
    <BlockList blocks={page.layout} pageId={page.id} />
  </main>;
}
