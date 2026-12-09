import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { payloadClient } from "@/lib/cms";
import { sameSitePath } from "@/payload/preview";

export async function GET(request: Request) {
  const path = sameSitePath(request, new URL(request.url).searchParams.get("path"));
  if (!path) return new Response("Preview needs a page path on this site.", { status: 400 });
  const payload = await payloadClient();
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response("Sign in to the CMS to preview drafts.", { status: 403 });
  (await draftMode()).enable();
  redirect(path);
}
