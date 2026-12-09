import { Fragment, type ReactNode } from "react";

/** Splits "Line one / line two" into lines, as in the approved headings. */
export function lines(text: string): ReactNode {
  return breakLines(text, keepHyphens);
}

export function paragraphLines(text: string): ReactNode {
  return breakLines(text, (part) => part);
}

function breakLines(text: string, renderPart: (part: string) => ReactNode): ReactNode {
  const parts = text.split(" / ");
  // The space after <br /> keeps words apart on mobile, where the approved styles hide line breaks.
  return parts.map((part, index) => <Fragment key={index}>{renderPart(part)}{index < parts.length - 1 && <><br />{" "}</>}</Fragment>);
}

/** Keeps hyphenated words such as "follow-up" or "de-identified" on one line, so a heading never breaks at the hyphen. */
function keepHyphens(text: string): ReactNode {
  const pieces = text.split(/(\S+-\S+)/);
  if (pieces.length === 1) return text;
  return pieces.map((piece, index) => index % 2 ? <span key={index} style={{ whiteSpace: "nowrap" }}>{piece}</span> : piece);
}

/** Turns any email address in a line of copy into a mailto link, so "Email contact@zeenovo.com" can be clicked. */
export function linkEmails(text: string | undefined): ReactNode {
  if (!text) return text;
  const pieces = text.split(/([\w.+-]+@[\w-]+\.[\w.-]*\w)/);
  if (pieces.length === 1) return text;
  return pieces.map((piece, index) => index % 2 ? <a key={index} className="inline-link" href={`mailto:${piece}`}>{piece}</a> : piece);
}
