import RustBenefits from "../rust-benefits";

export default function Migrate() {
  return (
    <main className="migration-page">
      <section className="migration-hero" aria-labelledby="migration-title">
        <h1 className="migration-title" id="migration-title">
          <span className="migration-title-line">Move your codebase</span>
          <span className="migration-title-line">
            to <strong>Rust.</strong>
          </span>
        </h1>
      </section>
      <RustBenefits />
      <section className="migration-process" aria-labelledby="migration-process-title">
        <header className="migration-process-heading">
          <span className="migration-process-eyebrow">THE PROCESS</span>
          <h2 id="migration-process-title">
            From first conversation to confident handoff.
          </h2>
        </header>

        <ol className="migration-timeline" aria-label="Migration steps">
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">01</span>
            <div>
              <h3>Discovery call</h3>
              <p>
                You explain the problem in detail. We discuss how I can help
                solve it, and I’m happy to sign an NDA if needed.
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">02</span>
            <div>
              <h3>Repository and scope review</h3>
              <p>
                I review the repository and migration scope to shape a plan
                around your actual codebase.
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">03</span>
            <div>
              <h3>Idiomatic, safe Rust</h3>
              <p>
                I carry out the agreed migration into idiomatic, safe Rust.
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">04</span>
            <div>
              <h3>Team training</h3>
              <p>
                I train your team to understand, maintain, and extend the
                codebase after I’m gone.
              </p>
            </div>
          </li>
        </ol>
      </section>
    </main>
  );
}
