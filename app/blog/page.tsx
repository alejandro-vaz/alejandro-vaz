import Link from "next/link";

const articles: {
  title: string;
  href: string;
  date: string;
  dateTime: string;
  description: string;
}[] = [];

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
