import Image from "next/image";

export default function MigrateHero() {
  return (
    <section
      className="migration-hero migration-hero-migrate"
      aria-labelledby="migration-title"
    >
      <h1 className="migration-title" id="migration-title">
        <span className="migration-title-line">Move your codebase</span>
        <span className="migration-title-line">
          to <strong>Rust.</strong>
        </span>
      </h1>
      <div className="migration-hero-art">
        <Image
          className="migration-ferris"
          src="/ferris.svg"
          alt=""
          width={1200}
          height={800}
          unoptimized
          preload
        />
        <ul className="migration-snacks" aria-label="Programming languages Ferris is about to eat">
          <li className="migration-snack migration-snack-python">
            <Image src="/language-logos/python.svg" alt="Python" width={24} height={24} unoptimized />
          </li>
          <li className="migration-snack migration-snack-node">
            <Image src="/language-logos/nodejs.svg" alt="Node.js" width={24} height={24} unoptimized />
          </li>
          <li className="migration-snack migration-snack-c">
            <Image src="/language-logos/c.svg" alt="C" width={24} height={24} unoptimized />
          </li>
          <li className="migration-snack migration-snack-cpp">
            <Image src="/language-logos/cplusplus.svg" alt="C++" width={24} height={24} unoptimized />
          </li>
          <li className="migration-snack migration-snack-shell">
            <Image src="/language-logos/shell.svg" alt="Shell" width={24} height={24} unoptimized />
          </li>
        </ul>
      </div>
    </section>
  );
}
