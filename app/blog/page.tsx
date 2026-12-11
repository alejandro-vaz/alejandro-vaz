import Link from "next/link";

const articles = [
  {
    title: "Markdown style test",
    href: "/blog/lorem-ipsum",
    date: "December 11, 2026",
    dateTime: "2026-12-11",
    description:
      "A visual tour through headings, links, lists, quotes, code, tables, images, footnotes, and other Markdown elements.",
  },
  {
    title: "A calmer way to build for the web",
    href: "/blog/a-calmer-way-to-build-for-the-web",
    date: "December 18, 2026",
    dateTime: "2026-12-18",
    description:
      "A mock article about making thoughtful technical choices, keeping interfaces clear, and leaving room for the work to evolve.",
  },
];

export default function BlogPage() {
  return (
    <section className="blog-directory" aria-label="Blog articles">
      {articles.map((article) => (
        <Link className="blog-directory-card" href={article.href} key={article.href}>
          <time className="blog-directory-date" dateTime={article.dateTime}>
            {article.date}
          </time>
          <div className="blog-directory-copy">
            <h2>{article.title}</h2>
            <p>{article.description}</p>
          </div>
          <span className="blog-directory-action" aria-hidden="true">
            ↗
          </span>
        </Link>
      ))}
    </section>
  );
}
