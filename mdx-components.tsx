import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import ShareButton from "./app/blog/share-button";

function ArticleTitle({ children, ...props }: ComponentProps<"h1">) {
  return (
    <header className="blog-article-heading">
      <h1 {...props}>{children}</h1>
      <ShareButton />
    </header>
  );
}

const components: MDXComponents = {
  h1: ArticleTitle,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
