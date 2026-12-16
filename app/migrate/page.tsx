import Image from "next/image";
import RustBenefits from "../rust-benefits";

export default function Migrate() {
  return (
    <main className="migration-page">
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
              <h3>Discovery Call</h3>
              <p>
                You <strong>explain all the problems in detail.</strong> We discuss how I can help
                solve them, signing a Non-Disclosure Agreement if needed.
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">02</span>
            <div>
              <h3>Repository and Scope Review</h3>
              <p>
                I <strong>review the repository</strong> and migration scope to shape a plan
                around your actual codebase.
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">03</span>
            <div>
              <h3>Idiomatic, Safe Rust</h3>
              <p>
                I <strong>carry out the agreed migration</strong> into idiomatic, safe Rust; and unblock any other limitations you would have encountered on the way.
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">04</span>
            <div>
              <h3>Team Training</h3>
              <p>
                <strong>I train your team</strong> to understand, maintain, and extend the
                codebase after I’m gone.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="migration-cta" aria-labelledby="migration-cta-title">
        <div className="migration-cta-card">
          <div className="migration-cta-copy">
            <span className="migration-process-eyebrow">LET’S TALK</span>
            <h2 id="migration-cta-title">Let’s talk about your migration.</h2>
            <p>
              Bring your codebase, constraints, and questions. We’ll talk through
              the problem and possible next steps together.
            </p>
          </div>
          <a
            className="migration-cta-link"
            href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/migration"
            target="_blank"
            rel="noreferrer"
          >
            Book an initial call <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
