import RustBenefits from "../rust-benefits";

export default function Migrate() {
  return (
    <main className="migration-page">
      <section className="migration-hero" aria-labelledby="migration-title">
        <h1 className="migration-title" id="migration-title">
          <span className="migration-title-line">Move your codebase</span>
          <span className="migration-title-line">
            to <strong>Rust</strong>.
          </span>
        </h1>
      </section>
      <RustBenefits />
    </main>
  );
}
