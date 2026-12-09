import type { DefaultNodeTypes, SerializedHeadingNode, SerializedLinkNode } from "@payloadcms/richtext-lexical";
import { LinkJSXConverter, RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import Image from "next/image";
import ArticleToc from "@/components/article/ArticleToc";
import { articlePath } from "@/components/articles/categories";
import { imageOf } from "@/components/blocks/types";
import type { Article } from "@/payload-types";
import styles from "@/components/article/article.module.css";

type Body = Article["body"];
type BodyNode = Body["root"]["children"][number];
type Heading = { id: string; title: string };
type Section = { heading?: Heading; nodes: BodyNode[] };

const isSectionHeading = (node: BodyNode): node is BodyNode & SerializedHeadingNode => node.type === "heading" && node.tag === "h2";

const anchorOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function sectionsOf(body: Body): Section[] {
  const sections: Section[] = [];
  for (const node of body.root.children) {
    if (isSectionHeading(node)) {
      const title = node.children.map((child) => ("text" in child && typeof child.text === "string" ? child.text : "")).join("");
      sections.push({ heading: { id: anchorOf(title), title }, nodes: [node] });
    } else if (sections.length) sections[sections.length - 1].nodes.push(node);
    else sections.push({ nodes: [node] });
  }
  return sections;
}

function internalDocToHref({ linkNode }: { linkNode: SerializedLinkNode }) {
  const doc = linkNode.fields.doc;
  if (!doc || typeof doc.value !== "object") return "#";
  if (doc.relationTo === "articles" && typeof doc.value.slug === "string") return articlePath(doc.value.slug);
  return typeof doc.value.path === "string" ? doc.value.path : "#";
}

const converters: JSXConvertersFunction<DefaultNodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  upload: ({ node }) => {
    if (node.relationTo !== "media" || typeof node.value === "string") return null;
    const image = imageOf(node.value);
    const caption = node.fields.caption;
    return <figure className={styles.figure}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 760px) 100vw, 720px" />
      {typeof caption === "string" && caption && <figcaption>{caption}</figcaption>}
    </figure>;
  },
});

export default function ArticleBody({ body }: { body: Body }) {
  const sections = sectionsOf(body);
  return <div className={styles.layout}>
    <ArticleToc sections={sections.flatMap(({ heading }) => (heading ? [heading] : []))} />
    <article className={styles.body}>
      {sections.map(({ heading, nodes }, index) => <section key={heading?.id ?? index} id={heading?.id}>
        <RichText data={{ ...body, root: { ...body.root, children: nodes } }} converters={converters} disableContainer />
      </section>)}
    </article>
  </div>;
}
