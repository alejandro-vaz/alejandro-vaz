const benefits = [
  {
    category: "INFRASTRUCTURE",
    title: "Less Machines Required.",
    description: (
      <>
        For CPU-bound services, Rust’s native performance can increase throughput
        per machine and help <strong>keep infrastructure costs predictably lower</strong> as
        demand grows.
      </>
    ),
  },
  {
    category: "RELIABILITY",
    title: "Fewer Safety Risks.",
    description: (
      <>
        Rust <strong>prevents many memory errors at compile time</strong> in safe code,
        reducing a major source of crashes and security vulnerabilities.
      </>
    ),
  },
  {
    category: "EXTENSIBILITY",
    title: "Add Features and Subsystems Reliably.",
    description: (
      <>
        Ownership and explicit types make important assumptions visible, helping
        teams evolve core services with <strong>less regression risk.</strong>
      </>
    ),
  },
];

export default function RustBenefits() {
  return (
    <section className="rust-section" aria-labelledby="rust-title">
      <header className="rust-heading">
        <div>
          <span className="section-eyebrow">THE BUSINESS CASE</span>
          <h2 className="rust-title" id="rust-title">
            Why Rust?
          </h2>
        </div>
        <p className="rust-intro">
          A systems language is a long-term business decision. Rust helps teams
          reduce operating costs, production risk, and the cost of change.
        </p>
      </header>

      <div className="rust-benefit-grid">
        {benefits.map((benefit, index) => (
          <article className="rust-benefit-card" key={benefit.number}>
            <div className="rust-benefit-meta">
              <span className="rust-benefit-number">{index + 1}.</span>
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
