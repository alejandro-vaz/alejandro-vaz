import RustBenefits from "../rust-benefits";

export default function Migrate() {
  return (
    <main className="migration-page">
      <section className="migration-hero" aria-labelledby="migration-title">
        <h1 className="migration-title" id="migration-title">
          Move your codebase to <strong>Rust</strong>.
        </h1>
      </section>
      <RustBenefits />
    </main>
  );
}
