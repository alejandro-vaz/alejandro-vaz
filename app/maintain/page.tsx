import CallToAction from "../call-to-action";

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
      <CallToAction
        titleId="maintenance-cta-title"
        title="Let’s talk about your maintenance needs."
        description="Call me to discuss how I can keep your Rust codebase reliable and well maintained."
        href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/maintenance"
        linkText="Book a call"
      />
    </main>
  );
}
