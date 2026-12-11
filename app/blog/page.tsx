import Link from "next/link";

const articles = [
  {
    title: "Markdown style test",
    href: "/blog/lorem-ipsum",
    date: "Dec 11, 2026",
    dateTime: "2026-12-11",
    description:
      "A visual tour through headings, links, lists, quotes, code, tables, images, footnotes, and other Markdown elements.",
  },
  {
    title: "A calmer way to build for the web",
    href: "/blog/a-calmer-way-to-build-for-the-web",
    date: "Dec 18, 2026",
    dateTime: "2026-12-18",
    description:
      "A mock article about making thoughtful technical choices, keeping interfaces clear, and leaving room for the work to evolve.",
  },
];

export default function BlogPage() {
  return (
    <>
      <header className="blog-page-heading">
        <h1>Blog</h1>
      </header>
      <section className="blog-directory" aria-label="Blog articles">
        {articles.map((article) => (
          <Link className="blog-directory-card" href={article.href} key={article.href}>
            <div className="blog-directory-copy">
              <div className="blog-directory-head">
                <h2>{article.title}</h2>
                <time className="blog-directory-date" dateTime={article.dateTime}>
                  {article.date}
                </time>
              </div>
              <p>{article.description}</p>
            </div>
            <span className="blog-directory-action" aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
