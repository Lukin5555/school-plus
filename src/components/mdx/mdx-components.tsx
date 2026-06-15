import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Presentational overrides for HTML elements produced from Markdown. Internal
 * links (including resolved [[Wikilinks]], which start with `/`) use the Next.js
 * <Link> for client-side navigation.
 */
export const mdxComponents = {
  a: ({ href = "", className, ...props }: ComponentProps<"a">) => {
    const isInternal = href.startsWith("/");
    const isWiki = (className ?? "").includes("internal");
    const styles = isWiki
      ? "font-medium text-indigo-600 underline decoration-indigo-300 decoration-dotted underline-offset-4 hover:text-indigo-800"
      : "font-medium text-indigo-600 underline underline-offset-4 hover:text-indigo-800";
    if (isInternal) {
      return <Link href={href} className={styles} {...props} />;
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={styles}
        {...props}
      />
    );
  },
};
