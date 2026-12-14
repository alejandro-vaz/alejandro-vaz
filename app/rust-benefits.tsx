const benefits = [
  {
    number: "01",
    category: "INFRASTRUCTURE",
    title: "More work per machine.",
    description:
      "For CPU-bound services, Rust’s native performance can increase throughput per machine and help keep infrastructure costs predictable as demand grows.",
  },
  {
    number: "02",
    category: "RELIABILITY",
    title: "Fewer memory-safety risks.",
    description:
      "Rust prevents many memory errors at compile time in safe code, reducing a major source of crashes and security vulnerabilities.",
  },
  {
    number: "03",
    category: "LONG-TERM CHANGE",
    title: "Change critical systems with confidence.",
    description:
      "Ownership and explicit types make important assumptions visible, helping teams evolve core services with less regression risk.",
  },
];

export default function RustBenefits() {
  return (
    <section className="rust-section" aria-labelledby="rust-title">
      <header className="rust-heading">
        <div>
          <span className="rust-eyebrow">THE BUSINESS CASE</span>
          <h2 className="rust-title" id="rust-title">
            Why Rust?
          </h2>
        </div>
        <p className="rust-intro">
          A systems language is a long-term business decision. Rust helps teams
          control operating costs, production risk, and the cost of change.
        </p>
      </header>

      <div className="rust-benefit-grid">
        {benefits.map((benefit) => (
          <article className="rust-benefit-card" key={benefit.number}>
            <div className="rust-benefit-meta">
              <span className="rust-benefit-number">{benefit.number}</span>
              <span className="rust-benefit-category">{benefit.category}</span>
            </div>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
