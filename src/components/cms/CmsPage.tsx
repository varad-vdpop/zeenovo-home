import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { findPage, redirectOrNotFound } from "@/lib/cms";
import { shareMeta } from "@/lib/metadata";
import LivePreview from "./LivePreview";
import { templates } from "./templates";

export async function cmsMetadata(path: string): Promise<Metadata> {
  const page = await findPage(path);
  return page ? shareMeta({ title: page.meta.title, description: page.meta.description }) : {};
}

export default async function CmsPage({ path }: { path: string }) {
  const page = await findPage(path);
  if (!page) return redirectOrNotFound(path);
  const { isEnabled: draft } = await draftMode();
  const Template = templates[page.template];
  return <>
    {draft && <LivePreview />}
    <Template page={page} />
  </>;
}
