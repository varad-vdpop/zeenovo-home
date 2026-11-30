// Blog posts with a page of their own (/blog/[slug]). Each post is a list of sections; the article page builds its
// table of contents from the section titles. Posts without a page yet stay as "Coming soon" cards on /blog.

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string; width: number; height: number };

export type Post = {
  slug: string;
  category: string;
  title: string;
  description: string;
  author: string;
  date: string;
  readTime: string;
  sections: { id: string; title: string; blocks: PostBlock[] }[];
};

export const posts: Post[] = [
  {
    slug: "follow-up-by-exception",
    category: "Clinical practice",
    title: "Follow-up by exception: call only the patients who need it",
    description: "Most patients recover as expected. Here is how to check on every one of them, and spend your phone time on the few who are not.",
    author: "ZeeNovo Team",
    date: "25 Nov 2026",
    readTime: "6 min read",
    sections: [
      {
        id: "the-call-list",
        title: "Why the call list never ends",
        blocks: [
          { type: "p", text: "Every minor ailment visit, every new prescription and every vaccine ends with the same good intention: we will check in on this patient in a few days. Then the week fills up. The follow-up list grows faster than anyone can work through it, and the calls that do happen are mostly to patients who are already fine." },
          { type: "p", text: "Phoning everyone treats every patient the same. Most are recovering as expected and would happily answer two questions on their phone. A few are not, and those are the conversations that change care. The work is to find them quickly." },
        ],
      },
      {
        id: "by-exception",
        title: "What follow-up by exception means",
        blocks: [
          { type: "p", text: "Follow-up by exception means every patient is asked, and a pharmacist only steps in when an answer needs one. The patient receives a short set of questions after the visit, answers through a secure link, and the record is updated. Answers that point to a problem are flagged for review." },
          { type: "quote", text: "The test for a good follow-up: could a patient who is doing well finish it in under a minute, and would a patient who is not doing well be impossible to miss?" },
          { type: "p", text: "Nobody falls off the list, and the pharmacist's time goes to the patients whose answers asked for it." },
        ],
      },
      {
        id: "the-questions",
        title: "Choosing the questions",
        blocks: [
          { type: "p", text: "Set the questions once for each service, not for each visit. Keep them short, plain and specific to what you need to know." },
          { type: "list", items: [
            "Ask how the symptoms are now: resolved, improved, no change or worse.",
            "Ask whether the treatment was taken as advised, so non-adherence is visible.",
            "Ask about side effects in the patient's own words.",
            "Decide in advance which answers should flag the follow-up for a pharmacist.",
          ] },
          { type: "image", src: "/assets/clinical/minor-editorial.png", alt: "A patient holding two capsules and a glass of water", caption: "A question about how the treatment was taken shows non-adherence before it becomes a repeat visit.", width: 749, height: 1125 },
          { type: "p", text: "Two to four questions is usually enough. Every extra question lowers the number of patients who answer." },
        ],
      },
      {
        id: "timing",
        title: "When to send, and how many attempts",
        blocks: [
          { type: "p", text: "Match the timing to the condition. A treatment that should work within a few days needs an early check; a longer course can wait until the patient would expect to see a change." },
          { type: "p", text: "Not every patient answers the first message. Set a small number of attempts, a few days apart, and decide what happens when none are answered: a call, a note on the record, or nothing for low-risk services." },
        ],
      },
      {
        id: "flagged-responses",
        title: "What to do with a flagged response",
        blocks: [
          { type: "p", text: "A flagged follow-up is a prompt, not a diagnosis. Open the visit, read the answers next to what was assessed and recommended, and decide on the next step." },
          { type: "list", items: [
            "Call the patient to understand what changed.",
            "Book a follow-up visit, in person or by phone.",
            "Refer to the family physician, with the visit record attached.",
            "Record the outcome, so the follow-up is closed.",
          ] },
        ],
      },
      {
        id: "documenting",
        title: "Keeping the record complete",
        blocks: [
          { type: "p", text: "The questions, the patient's answers, any flag and what the pharmacist did about it belong on the same record as the visit. When an assessor or a physician asks what happened after the appointment, the answer should already be there, with dates." },
        ],
      },
      {
        id: "getting-started",
        title: "Getting started this week",
        blocks: [
          { type: "list", items: [
            "Pick the one service with the longest follow-up list.",
            "Write its questions and the answers that should flag.",
            "Choose when the first follow-up goes out and how many attempts follow.",
            "Review flagged follow-ups at a set time each day.",
          ] },
          { type: "p", text: "Once the first service runs on its own, add the next. The call list gets shorter, and the calls you make are the ones that matter." },
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
