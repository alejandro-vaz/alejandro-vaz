export default function Maintain() {
  return (
    <main className="migration-page">
      <section className="migration-hero" aria-labelledby="maintenance-title">
        <h1 className="migration-title maintenance-title" id="maintenance-title">
          <span className="migration-title-line">
            Reliable, <strong>expert</strong>
          </span>
          <span className="migration-title-line">Rust codebase maintenance</span>
        </h1>
      </section>
      <section className="migration-cta" aria-labelledby="maintenance-cta-title">
        <div className="migration-cta-card">
          <div className="migration-cta-copy">
            <span className="migration-process-eyebrow">LET’S TALK</span>
            <h2 id="maintenance-cta-title">
              Let’s talk about your maintenance needs.
            </h2>
            <p>
              Call me to discuss how I can keep your Rust codebase reliable and
              well maintained.
            </p>
          </div>
          <a
            className="migration-cta-link"
            href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/maintenance"
            target="_blank"
            rel="noreferrer"
          >
            Book a call <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
