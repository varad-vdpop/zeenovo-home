import config from "@payload-config";
import { draftMode } from "next/headers";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { getPayload } from "payload";
import { cache } from "react";
import { populated } from "@/components/blocks/types";

export const payloadClient = () => getPayload({ config });

export const findPage = cache(async (path: string) => {
  const { isEnabled: draft } = await draftMode();
  const payload = await payloadClient();
  const { docs } = await payload.find({ collection: "pages", where: { path: { equals: path } }, depth: 2, limit: 1, pagination: false, draft, overrideAccess: draft });
  return docs.at(0);
});

export const findSiteChrome = cache(async () => {
  const payload = await payloadClient();
  const [navigation, footer] = await Promise.all([payload.findGlobal({ slug: "navigation" }), payload.findGlobal({ slug: "footer" })]);
  return { navigation, footer };
});

export async function redirectOrNotFound(path: string): Promise<never> {
  const payload = await payloadClient();
  const { docs } = await payload.find({ collection: "redirects", where: { from: { equals: path } }, depth: 1, limit: 1, pagination: false });
  const match = docs.at(0);
  const reference = match?.to?.type === "reference" && match.to.reference ? populated(match.to.reference.value) : undefined;
  const target = reference ? (reference._status === "published" ? reference.path : undefined) : match?.to?.url;
  if (match && target) (match.type === "302" ? redirect : permanentRedirect)(target);
  notFound();
}
