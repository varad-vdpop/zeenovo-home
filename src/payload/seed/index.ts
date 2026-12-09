import config from "@payload-config";
import { commitTransaction, createLocalReq, getPayload, initTransaction, killTransaction, type PayloadRequest } from "payload";
import type { TileIconKey } from "@/components/blocks/media";
import { sceneKeys } from "@/components/sceneKeys";
import { seedContext } from "./context";
import { seedGlobals } from "./globals";
import legacyFeatures from "./legacy/features.json";
import { mediaUploader } from "./media";
import { articlesPages, seedArticles } from "./articles";
import { homePages } from "./home";
import { blockPages, type PageSeed } from "./pages";
import { productPagesPages } from "./productPages";
import { provincesPages } from "./provinces";
import type { Seeders } from "./transform";

type LegacyFeature = { title: string; text: string; icon: TileIconKey };

const pageSources: ((seeders: Seeders) => Promise<PageSeed[]>)[] = [blockPages, homePages, productPagesPages, provincesPages, articlesPages];

async function seed(req: PayloadRequest) {
  const { payload } = req;
  const features = new Map<string, number>();
  for (const [key, feature] of Object.entries(legacyFeatures.features as Record<string, LegacyFeature>)) {
    const doc = await payload.create({ collection: "features", req, data: { screen: sceneKeys.find((scene) => scene === key), title: feature.title, text: feature.text, icon: feature.icon } });
    features.set(key, doc.id);
  }
  payload.logger.info(`Seeded ${features.size} features.`);

  const seeders: Seeders = { media: mediaUploader(req), features };
  await seedArticles(req, seeders);
  payload.logger.info("Seeded blog posts.");
  let pages = 0;
  for (const source of pageSources) {
    for (const page of await source(seeders)) {
      await payload.create({ collection: "pages", req, data: { ...page, _status: "published" } });
      pages += 1;
    }
  }
  payload.logger.info(`Seeded ${pages} pages.`);

  await seedGlobals(req);
  payload.logger.info("Seeded navigation and footer.");
}

const payload = await getPayload({ config });
const existing = await Promise.all((["pages", "features", "media"] as const).map((collection) => payload.count({ collection })));
if (existing.some(({ totalDocs }) => totalDocs > 0)) {
  payload.logger.error("The database already has content. The seed only fills an empty database.");
  process.exit(1);
}

const req = await createLocalReq({ context: seedContext }, payload);
await initTransaction(req);
try {
  await seed(req);
  await commitTransaction(req);
} catch (error) {
  await killTransaction(req);
  payload.logger.error({ err: error, msg: "Seed failed. Nothing was saved." });
  process.exit(1);
}
process.exit(0);
