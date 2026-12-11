// The parts of an article page (components/article/ArticlePage.tsx), shared by blog posts and the resources sections.
// The article page builds its table of contents from the section titles.

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  /** A numbered list, for steps done in order. */
  | { type: "steps"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string; width: number; height: number };

export type ArticleSection = { id: string; title: string; blocks: ArticleBlock[] };
