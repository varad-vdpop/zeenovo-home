"use server";

import { payloadClient } from "@/lib/cms";
import type { FormBlock } from "./types";

export type FormState = { status: "idle" | "sent" } | { status: "error"; message: string };

type Field = FormBlock["fields"][number];
type Answer = { question: string; answer: string };

const maxLength = 5000;
const emailPattern = /^[^\s@]+@[^\s@]+$/;

function answerFor(field: Field, data: FormData): Answer | string {
  const values = data.getAll(field.label).filter((value): value is string => typeof value === "string").map((value) => value.trim());
  const answer = (value: string) => ({ question: field.label, answer: value });
  switch (field.blockType) {
    case "formChecks":
      return answer(values.filter((value) => field.options.includes(value)).join(", "));
    case "formSelect": {
      const [value = ""] = values;
      return field.options.includes(value) ? answer(value) : `Choose an option for “${field.label}”.`;
    }
    case "formInput":
    case "formTextarea": {
      const [value = ""] = values;
      if (!value && !field.optional) return `Fill in “${field.label}”.`;
      if (value.length > maxLength) return `“${field.label}” is too long.`;
      if (field.blockType === "formInput" && field.kind === "email" && value && !emailPattern.test(value)) return `Enter a valid email for “${field.label}”.`;
      return answer(value);
    }
  }
}

export async function submitForm(_: FormState, data: FormData): Promise<FormState> {
  if (data.get("$website")) return { status: "sent" };
  const pageId = Number(data.get("$page"));
  const blockId = data.get("$block");
  if (!Number.isInteger(pageId)) return { status: "error", message: "This form is no longer available. Reload the page and try again." };
  const payload = await payloadClient();
  const { docs: [page] } = await payload.find({ collection: "pages", where: { id: { equals: pageId } }, depth: 0, limit: 1, overrideAccess: false });
  const form = page?.layout.find((block): block is FormBlock => block.blockType === "form" && block.id === blockId);
  if (!page || !form) return { status: "error", message: "This form is no longer available. Reload the page and try again." };

  const answers: Answer[] = [];
  for (const field of form.fields) {
    const result = answerFor(field, data);
    if (typeof result === "string") return { status: "error", message: result };
    answers.push(result);
  }

  await payload.create({ collection: "form-submissions", data: { form: form.formTitle || page.title, path: page.path, answers } });
  return { status: "sent" };
}
