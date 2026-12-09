import { BlockList, type TemplatePage } from "@/components/cms/Blocks";

export default function HomeTemplate({ page }: { page: TemplatePage }) {
  return <main><BlockList blocks={page.layout} pageId={page.id} /></main>;
}
