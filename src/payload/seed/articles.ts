import { randomBytes } from "node:crypto";
import type {
  SerializedHeadingNode,
  SerializedListItemNode,
  SerializedListNode,
  SerializedParagraphNode,
  SerializedQuoteNode,
  SerializedTextNode,
  SerializedUploadNode,
} from "@payloadcms/richtext-lexical";
import type { SerializedLexicalNode } from "@payloadcms/richtext-lexical/lexical";
import type { PayloadRequest } from "payload";
import type { Article } from "@/payload-types";
import type { PageSeed } from "./pages";
import type { Seeders } from "./transform";

const element = { direction: "ltr", format: "", indent: 0, version: 1 } as const;

const text = (value: string): SerializedTextNode => ({ type: "text", text: value, detail: 0, format: 0, mode: "normal", style: "", version: 1 });

const p = (value: string): SerializedParagraphNode => ({ ...element, type: "paragraph", textFormat: 0, children: [text(value)] });

const h2 = (value: string): SerializedHeadingNode => ({ ...element, type: "heading", tag: "h2", children: [text(value)] });

const quote = (value: string): SerializedQuoteNode => ({ ...element, type: "quote", children: [text(value)] });

const list = (items: string[]): SerializedListNode => ({
  ...element,
  type: "list",
  listType: "bullet",
  tag: "ul",
  start: 1,
  children: items.map((item, index): SerializedListItemNode => ({ ...element, type: "listitem", value: index + 1, checked: undefined, children: [text(item)] })),
});

const image = (media: number, caption: string): SerializedUploadNode => ({
  type: "upload",
  version: 3,
  format: "",
  id: randomBytes(12).toString("hex"),
  relationTo: "media",
  value: media,
  fields: { caption },
});

const body = (nodes: SerializedLexicalNode[]): Article["body"] => ({ root: { ...element, type: "root", children: nodes } });

type ArticleSeed = Omit<Article, "id" | "createdAt" | "updatedAt" | "_status">;

const articles = async ({ media }: Seeders): Promise<ArticleSeed[]> => [
  {
    slug: "follow-up-by-exception",
    category: "clinical",
    title: "Follow-up by exception: call only the patients who need it",
    description: "Most patients recover as expected. Here is how to check on every one of them, and spend your phone time on the few who are not.",
    author: "ZeeNovo Team",
    date: "2026-11-25T12:00:00.000Z",
    readTime: "6 min read",
    body: body([
      h2("Why the call list never ends"),
      p("Every minor ailment visit, every new prescription and every vaccine ends with the same good intention: we will check in on this patient in a few days. Then the week fills up. The follow-up list grows faster than anyone can work through it, and the calls that do happen are mostly to patients who are already fine."),
      p("Phoning everyone treats every patient the same. Most are recovering as expected and would happily answer two questions on their phone. A few are not, and those are the conversations that change care. The work is to find them quickly."),
      h2("What follow-up by exception means"),
      p("Follow-up by exception means every patient is asked, and a pharmacist only steps in when an answer needs one. The patient receives a short set of questions after the visit, answers through a secure link, and the record is updated. Answers that point to a problem are flagged for review."),
      quote("The test for a good follow-up: could a patient who is doing well finish it in under a minute, and would a patient who is not doing well be impossible to miss?"),
      p("Nobody falls off the list, and the pharmacist's time goes to the patients whose answers asked for it."),
      h2("Choosing the questions"),
      p("Set the questions once for each service, not for each visit. Keep them short, plain and specific to what you need to know."),
      list([
        "Ask how the symptoms are now: resolved, improved, no change or worse.",
        "Ask whether the treatment was taken as advised, so non-adherence is visible.",
        "Ask about side effects in the patient's own words.",
        "Decide in advance which answers should flag the follow-up for a pharmacist.",
      ]),
      image(
        await media("/assets/clinical/minor-editorial.png", "A patient holding two capsules and a glass of water"),
        "A question about how the treatment was taken shows non-adherence before it becomes a repeat visit.",
      ),
      p("Two to four questions is usually enough. Every extra question lowers the number of patients who answer."),
      h2("When to send, and how many attempts"),
      p("Match the timing to the condition. A treatment that should work within a few days needs an early check; a longer course can wait until the patient would expect to see a change."),
      p("Not every patient answers the first message. Set a small number of attempts, a few days apart, and decide what happens when none are answered: a call, a note on the record, or nothing for low-risk services."),
      h2("What to do with a flagged response"),
      p("A flagged follow-up is a prompt, not a diagnosis. Open the visit, read the answers next to what was assessed and recommended, and decide on the next step."),
      list([
        "Call the patient to understand what changed.",
        "Book a follow-up visit, in person or by phone.",
        "Refer to the family physician, with the visit record attached.",
        "Record the outcome, so the follow-up is closed.",
      ]),
      h2("Keeping the record complete"),
      p("The questions, the patient's answers, any flag and what the pharmacist did about it belong on the same record as the visit. When an assessor or a physician asks what happened after the appointment, the answer should already be there, with dates."),
      h2("Getting started this week"),
      list([
        "Pick the one service with the longest follow-up list.",
        "Write its questions and the answers that should flag.",
        "Choose when the first follow-up goes out and how many attempts follow.",
        "Review flagged follow-ups at a set time each day.",
      ]),
      p("Once the first service runs on its own, add the next. The call list gets shorter, and the calls you make are the ones that matter."),
    ]),
  },
];

export async function seedArticles(req: PayloadRequest, seeders: Seeders) {
  for (const article of await articles(seeders)) await req.payload.create({ collection: "articles", req, data: { ...article, _status: "published" } });
  await req.payload.updateGlobal({
    slug: "blog",
    req,
    data: {
      back: { label: "Blog", href: "/blog" },
      moreTitle: "More from the blog",
      cta: { eyebrow: "Get started", title: "See ZeeNovo with / your own services.", action: { label: "Book a Demo", href: "/book-a-demo" } },
    },
  });
}

export async function articlesPages(): Promise<PageSeed[]> {
  return [
    {
      title: "ZeeNovo blog",
      path: "/blog",
      template: "default",
      meta: { title: "ZeeNovo blog | Canadian pharmacy practice and safety", description: "Practical articles on minor ailments, vaccine clinics, incident reporting, OCP assessments, MedsCheck and compounding for Canadian pharmacies." },
      layout: [
        {
          blockType: "articleIndex",
          title: "The ZeeNovo blog",
          description: "Practice, policy and product, for Canadian pharmacy teams.",
          upcomingLabel: "Coming soon",
          upcoming: [
            { category: "provincial", title: "Ontario's minor ailments program: what to document", text: "The conditions pharmacists can assess, what the record must show and where time is lost." },
            { category: "safety", title: "Incident reporting: the fields that matter", text: "Which fields matter, and how guided steps cut reporting time without losing detail." },
            { category: "clinical", title: "Running a flu clinic week", text: "Slots, walk-in queues, group bookings and second-dose reminders." },
            { category: "provincial", title: "OCP practice assessment: the records to have ready", text: "What assessors look for, and how to check your readiness first." },
            { category: "safety", title: "The ISMP MSSA: scope and frequency", text: "What the Medication Safety Self-Assessment covers, who takes part and how to act on results." },
            { category: "provincial", title: "MedsCheck forms, explained", text: "Which form is used when, and what each needs." },
            { category: "clinical", title: "Cold-chain excursions: what to record and who to tell", text: "The readings, actions and reports a fridge temperature excursion needs." },
            { category: "business", title: "SOPs your team will read", text: "Structure, length and sign-off." },
            { category: "business", title: "Billing PINs for pharmacist services in Ontario", text: "Which PIN applies to each service, visit mode and outcome." },
            { category: "clinical", title: "NAPRA non-sterile compounding: what the batch record must show", text: "The entries a non-sterile batch record needs under the NAPRA standards." },
          ],
        },
        { blockType: "cta", eyebrow: "Get started", title: "See ZeeNovo with / your own services.", action: { label: "Book a Demo", href: "/book-a-demo" } },
      ],
    },
  ];
}
