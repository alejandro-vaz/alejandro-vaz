export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="page-shell">
      <div className="blog-content">{children}</div>
    </main>
  );
}
