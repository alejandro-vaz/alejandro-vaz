"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const articles = [
  {
    title: "Markdown style test",
    href: "/blog/lorem-ipsum",
    category: "Markdown",
    description:
      "A visual tour through the building blocks of a good article: headings, links, lists, quotes, code, tables, images, and more.",
    readTime: "2 min read",
    number: "01",
  },
];

const categories = ["All writing", ...new Set(articles.map((article) => article.category))];

export default function BlogIndex() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All writing");

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory = activeCategory === "All writing" || article.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${article.title} ${article.description} ${article.category}`.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="blog-index">
      <header className="blog-index-hero">
        <div className="blog-index-intro">
          <span className="blog-index-eyebrow"><span /> Notes from the work</span>
          <h1 className="blog-index-title" id="blog-title">
            Ideas worth
            <br />
            <span>keeping.</span>
          </h1>
          <p className="blog-index-description">
            A growing collection of notes, useful details, and things I learn along the way.
          </p>
        </div>
        <div className="blog-index-mark" aria-hidden="true">
          <span className="blog-index-mark-orbit blog-index-mark-orbit-one" />
          <span className="blog-index-mark-orbit blog-index-mark-orbit-two" />
          <span className="blog-index-mark-core">A<span>V</span></span>
          <span className="blog-index-mark-caption">FIELD NOTES<br />NO. 001</span>
        </div>
        <div className="blog-index-meta-line">
          <span>THE JOURNAL</span>
          <span>{String(articles.length).padStart(2, "0")} {articles.length === 1 ? "ARTICLE" : "ARTICLES"}</span>
          <span>EST. 2026</span>
        </div>
      </header>

      <section className="blog-archive" aria-labelledby="blog-archive-title">
        <div className="blog-archive-heading">
          <div>
            <span className="blog-section-kicker">Browse the archive</span>
            <h2 id="blog-archive-title">Recent writing</h2>
          </div>
          <label className="blog-search">
            <span className="blog-search-icon" aria-hidden="true">⌕</span>
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              placeholder="Search articles"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

        <div className="blog-archive-toolbar">
          <div className="blog-category-filters" aria-label="Filter by topic">
            {categories.map((category) => (
              <button
                className={`blog-category-filter${activeCategory === category ? " is-active" : ""}`}
                type="button"
                aria-pressed={activeCategory === category}
                key={category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="blog-result-count">
            {String(filteredArticles.length).padStart(2, "0")} {filteredArticles.length === 1 ? "result" : "results"}
          </span>
        </div>

        {filteredArticles.length > 0 ? (
          <div className="blog-article-list">
            {filteredArticles.map((article) => (
              <article className="blog-article-card" key={article.href}>
                <span className="blog-article-number">{article.number}</span>
                <div className="blog-article-main">
                  <div className="blog-article-meta">
                    <span className="blog-article-category">{article.category}</span>
                    <span className="blog-meta-dot" />
                    <span>{article.readTime}</span>
                  </div>
                  <h3><Link href={article.href}>{article.title}</Link></h3>
                  <p>{article.description}</p>
                </div>
                <Link className="blog-article-arrow" href={article.href} aria-label={`Read ${article.title}`}>
                  <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="blog-no-results">
            <span className="blog-no-results-mark" aria-hidden="true">⌕</span>
            <h3>No matching articles</h3>
            <p>Try a different search or clear the current filters.</p>
            <button type="button" onClick={() => { setQuery(""); setActiveCategory("All writing"); }}>
              Clear filters <span aria-hidden="true">↗</span>
            </button>
          </div>
        )}

        <footer className="blog-index-footer">
          <span>More notes are on the way.</span>
          <Link href="/contact">Say hello <span aria-hidden="true">↗</span></Link>
        </footer>
      </section>
    </div>
  );
}
