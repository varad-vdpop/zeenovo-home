import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { redirectsPlugin } from "@payloadcms/plugin-redirects";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import { buildConfig } from "payload";
import { signedIn, anyone } from "./payload/access";
import { Articles } from "./payload/collections/Articles";
import { Features } from "./payload/collections/Features";
import { FormSubmissions } from "./payload/collections/FormSubmissions";
import { Media } from "./payload/collections/Media";
import { Pages } from "./payload/collections/Pages";
import { Users } from "./payload/collections/Users";
import { migrations } from "./migrations";
import { sesAdapter } from "./payload/email";
import { Blog } from "./payload/globals/Blog";
import { Footer } from "./payload/globals/Footer";
import { Navigation } from "./payload/globals/Navigation";
import { SiteSettings } from "./payload/globals/SiteSettings";
import { revalidateRedirectAfterChange, revalidateRedirectAfterDelete } from "./payload/revalidate";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const required = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name} in the environment (see .env.example).`);
  return value;
};

const mediaBucket = process.env.MEDIA_BUCKET;
const mediaStorage = mediaBucket ? { bucket: mediaBucket, url: required("MEDIA_URL") } : undefined;
const emailFrom = process.env.EMAIL_FROM;

export default buildConfig({
  secret: required("PAYLOAD_SECRET"),
  db: postgresAdapter({ pool: { connectionString: required("DATABASE_URL") }, prodMigrations: migrations }),
  editor: lexicalEditor(),
  collections: [Pages, Articles, Features, Media, FormSubmissions, Users],
  globals: [Navigation, Footer, Blog, SiteSettings],
  graphQL: { disable: true },
  email: emailFrom ? sesAdapter({ fromAddress: emailFrom, fromName: "ZeeNovo website" }) : undefined,
  admin: {
    user: Users.slug,
    avatar: "default",
    meta: { titleSuffix: " | ZeeNovo CMS" },
    importMap: { baseDir: path.resolve(dirname) },
    livePreview: {
      collections: [Pages.slug, Articles.slug],
      breakpoints: [
        { label: "Mobile", name: "mobile", width: 390, height: 844 },
        { label: "Tablet", name: "tablet", width: 820, height: 1180 },
        { label: "Desktop", name: "desktop", width: 1440, height: 900 },
      ],
    },
  },
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  plugins: [
    redirectsPlugin({
      collections: [Pages.slug],
      redirectTypes: ["301", "302"],
      overrides: {
        admin: { description: "Send an old address to a page or another URL." },
        access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
        hooks: { afterChange: [revalidateRedirectAfterChange], afterDelete: [revalidateRedirectAfterDelete] },
      },
    }),
    s3Storage({
      enabled: Boolean(mediaStorage),
      bucket: mediaStorage?.bucket ?? "",
      clientUploads: true,
      collections: {
        [Media.slug]: {
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }: { filename: string; prefix?: string }) => [mediaStorage?.url, prefix, encodeURIComponent(filename)].filter(Boolean).join("/"),
        },
      },
      config: {},
    }),
  ],
});
