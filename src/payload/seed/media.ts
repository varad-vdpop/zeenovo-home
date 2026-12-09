import { existsSync } from "node:fs";
import path from "node:path";
import type { PayloadRequest } from "payload";

const publicDir = path.resolve("public");

export type UploadMedia = (src: string, alt: string) => Promise<number>;

export function mediaUploader(req: PayloadRequest): UploadMedia {
  const uploads = new Map<string, Promise<number>>();
  return (src, alt) => {
    const existing = uploads.get(src);
    if (existing) return existing;
    const filePath = path.join(publicDir, src);
    if (!existsSync(filePath)) throw new Error(`Seed image ${src} is missing from ${publicDir}.`);
    const upload = req.payload.create({ collection: "media", data: { alt }, filePath, req }).then((doc) => doc.id);
    uploads.set(src, upload);
    return upload;
  };
}
