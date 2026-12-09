import CmsPage, { cmsMetadata } from "@/components/cms/CmsPage";

type Props = { params: Promise<{ slug?: string[] }> };

const pathOf = async ({ params }: Props) => `/${((await params).slug ?? []).join("/")}`;

export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: Props) {
  return cmsMetadata(await pathOf(props));
}

export default async function Page(props: Props) {
  return <CmsPage path={await pathOf(props)} />;
}
