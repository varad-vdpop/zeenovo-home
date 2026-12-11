import ResourceArticle, { resourceMetadata, resourceParams } from "@/components/article/ResourceArticle";

export function generateStaticParams() { return resourceParams("changelog"); }
export const dynamicParams = false;
export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return resourceMetadata("changelog", params); }
export default function Page({ params }: { params: Promise<{ slug: string }> }) { return <ResourceArticle section="changelog" params={params} />; }
