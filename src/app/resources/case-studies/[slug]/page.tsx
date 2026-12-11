import ResourceArticle, { resourceMetadata, resourceParams } from "@/components/article/ResourceArticle";

export function generateStaticParams() { return resourceParams("case-studies"); }
export const dynamicParams = false;
export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return resourceMetadata("case-studies", params); }
export default function Page({ params }: { params: Promise<{ slug: string }> }) { return <ResourceArticle section="case-studies" params={params} />; }
