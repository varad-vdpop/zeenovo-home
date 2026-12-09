import JournalIndex from "@/components/blocks/JournalIndex";
import type { AreaBlockType, ArticleIndexBlock, Renderers } from "@/components/blocks/types";
import { articleCategories } from "./categories";
import { articleCard, publishedArticles } from "./data";

async function ArticleIndex({ block }: { block: ArticleIndexBlock }) {
  const articles = await publishedArticles();
  const upcoming = (block.upcoming ?? []).map((item) => ({ tag: `${articleCategories[item.category]} · ${block.upcomingLabel}`, title: item.title, text: item.text }));
  return <JournalIndex title={block.title} description={block.description} filters={["All", ...Object.values(articleCategories)]} items={[...articles.map(articleCard), ...upcoming]} />;
}

export const articlesRenderers: Renderers<AreaBlockType<"article">> = {
  articleIndex: (block) => <ArticleIndex block={block} />,
};
