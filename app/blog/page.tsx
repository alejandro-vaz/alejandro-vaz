import Link from "next/link";

const articles = [
  {
    title: "Markdown style test",
    href: "/blog/lorem-ipsum",
    date: "December 11, 2026",
    description:
      "A visual tour through headings, links, lists, quotes, code, tables, images, footnotes, and other Markdown elements.",
  },
];

export default function BlogPage() {
  return (
    <section className="blog-directory" aria-label="Blog articles">
      {articles.map((article) => (
        <Link className="blog-directory-card" href={article.href} key={article.href}>
          <time className="blog-directory-date" dateTime="2026-12-11">
            {article.date}
          </time>
          <h2>{article.title}</h2>
          <p>{article.description}</p>
          <span className="blog-directory-action">
            Read article <span aria-hidden="true">↗</span>
          </span>
        </Link>
      ))}
    </section>
  );
}
