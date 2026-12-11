import ResourceArticle, { resourceMetadata, resourceParams } from "@/components/article/ResourceArticle";

export function generateStaticParams() { return resourceParams("guides"); }
export const dynamicParams = false;
export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return resourceMetadata("guides", params); }
export default function Page({ params }: { params: Promise<{ slug: string }> }) { return <ResourceArticle section="guides" params={params} />; }
