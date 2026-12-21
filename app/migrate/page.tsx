import Image from "next/image";
import CallToAction from "../components/cta";
import Timeline from "../components/timeline";
import Rust from "../components/rust";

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
      <Rust />
      <Timeline
        titleId="migration-process-title"
        title="From first conversation to confident handoff."
        ariaLabel="Migration steps"
        steps={[
          {
            title: "Discovery Call",
            description: (
              <>
                You <strong>explain all the problems in detail.</strong> We discuss how I can help
                solve them, signing a Non-Disclosure Agreement if needed.
              </>
            ),
          },
          {
            title: "Repository and Scope Review",
            description: (
              <>
                I <strong>review the repository</strong> and migration scope to shape a plan
                around your actual codebase.
              </>
            ),
          },
          {
            title: "Idiomatic, Safe Rust",
            description: (
              <>
                I <strong>carry out the agreed migration</strong> into idiomatic, safe Rust; and unblock any other limitations you would have encountered on the way.
              </>
            ),
          },
          {
            title: "Team Training",
            description: (
              <>
                <strong>I train your team</strong> to understand, maintain, and extend the
                codebase after I’m gone.
              </>
            ),
          },
        ]}
      />

      <CallToAction
        titleId="migration-cta-title"
        title="Let’s talk about your migration."
        description="Bring your codebase, constraints, and questions. We’ll talk through the problem and possible next steps together."
        href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/migration"
        linkText="Book an initial call"
        secondaryHref="mailto:alejandro.vaz.myt@gmail.com?body=Hello%20Alejandro%2C%0A%0A"
        secondaryText="Or email me instead"
      />
    </main>
  );
}
