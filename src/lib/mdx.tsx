import "server-only";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import wikiLinkPlugin from "remark-wiki-link";
import type { PluggableList } from "unified";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { slugify } from "@/lib/slugify";
import { getTitleToIdMap } from "@/lib/content";
import type { ReactElement } from "react";

/** Detects inline `$...$` or block `$$...$$` LaTeX. */
export function hasMath(source: string): boolean {
  return /\$\$[\s\S]+?\$\$/.test(source) || /\$[^$\n]+\$/.test(source);
}

/** Detects an embedded `<Quiz ... />` component. */
export function hasQuiz(source: string): boolean {
  return /<Quiz[\s/>]/.test(source);
}

export interface RenderResult {
  content: ReactElement;
  usedMath: boolean;
  usedQuiz: boolean;
}

/**
 * Compiles a Markdown/MDX string to React on the server. Heavy plugins and
 * components are loaded **lazily** and only when the source actually needs them:
 *
 *  - `remark-math` + `rehype-katex` (and the KaTeX stylesheet) are added only
 *    when the document contains LaTeX (`$`/`$$`).
 *  - The interactive `<Quiz />` client component is imported only when the
 *    document contains a `<Quiz />` tag, so its JS chunk is never sent to the
 *    browser for documents without quizzes.
 */
export async function renderMarkdown(source: string): Promise<RenderResult> {
  const usedMath = hasMath(source);
  const usedQuiz = hasQuiz(source);
  const titleToId = getTitleToIdMap();

  const remarkPlugins: PluggableList = [
    remarkGfm,
    [
      wikiLinkPlugin,
      {
        aliasDivider: "|",
        wikiLinkClassName: "internal wikilink",
        pageResolver: (name: string) => [titleToId[name] ?? slugify(name)],
        hrefTemplate: (permalink: string) => `/topic/${permalink}`,
      },
    ],
  ];
  const rehypePlugins: PluggableList = [];

  const components: Record<string, React.ComponentType<Record<string, unknown>>> = {
    ...(mdxComponents as Record<string, React.ComponentType<Record<string, unknown>>>),
  };

  let KatexStyles: React.ComponentType | null = null;

  if (usedMath) {
    const [{ default: remarkMath }, { default: rehypeKatex }, katexMod] =
      await Promise.all([
        import("remark-math"),
        import("rehype-katex"),
        import("@/components/mdx/KatexStyles"),
      ]);
    remarkPlugins.push(remarkMath);
    rehypePlugins.push([rehypeKatex, { strict: false }]);
    KatexStyles = katexMod.default;
  }

  if (usedQuiz) {
    const { default: Quiz } = await import("@/components/mdx/Quiz");
    components.Quiz = Quiz as unknown as React.ComponentType<
      Record<string, unknown>
    >;
  }

  const { content: compiled } = await compileMDX({
    source,
    components,
    options: {
      parseFrontmatter: false,
      // Content is authored in-repo and trusted, so we allow JS expressions in
      // MDX (e.g. `options={[...]}` / `answer={0}` on <Quiz />).
      blockJS: false,
      blockDangerousJS: false,
      mdxOptions: { format: "mdx", remarkPlugins, rehypePlugins },
    },
  });

  const content = (
    <>
      {KatexStyles ? <KatexStyles /> : null}
      {compiled}
    </>
  );

  return { content, usedMath, usedQuiz };
}
