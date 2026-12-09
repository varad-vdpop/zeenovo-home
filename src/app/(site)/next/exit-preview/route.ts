import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { sameSitePath } from "@/payload/preview";

export async function GET(request: Request) {
  (await draftMode()).disable();
  redirect(sameSitePath(request, new URL(request.url).searchParams.get("path")) ?? "/");
}
