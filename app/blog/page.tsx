import Link from "next/link";

export default function BlogIndex() {
  return (
    <section className="blog-index" aria-labelledby="blog-title">
      <h1 className="blog-title" id="blog-title">Blog</h1>
      <p>
        <Link href="/blog/lorem-ipsum">Lorem Ipsum</Link>
      </p>
    </section>
  );
}
