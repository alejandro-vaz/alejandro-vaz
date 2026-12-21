import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 className="hero-title" id="hero-title">
            <span className="hero-title-line">Fast and</span>
            <span className="hero-title-line">
              <strong>human</strong>
            </span>
            <span className="hero-title-line">Rust consulting</span>
          </h1>
        </div>

        <div className="hero-portrait">
          <Image
            className="hero-portrait-image"
            src="https://avatars.githubusercontent.com/u/181576763?v=4"
            alt="Alejandro Vaz's GitHub profile picture"
            fill
            sizes="(max-width: 820px) 70vw, 410px"
            fetchPriority="high"
            unoptimized
          />
        </div>
      </section>

      <section className="homepage-services" aria-labelledby="homepage-services-title">
        <header className="homepage-services-heading">
          <span className="section-eyebrow">WHAT I DO</span>
          <h2 className="homepage-services-title" id="homepage-services-title">
            Choose how I can help.
          </h2>
        </header>

        <div className="homepage-service-choices">
          <article
            className="homepage-service-choice homepage-service-choice-disabled"
            aria-disabled="true"
          >
            <h3 className="homepage-service-choice-title">Learn</h3>
            <p>Build practical Rust skills with hands-on training for your team.</p>
          </article>

          <Link className="homepage-service-choice" href="/maintain">
            <h3 className="homepage-service-choice-title">Maintain</h3>
            <p>Keep your Rust codebase reliable, current, and ready to evolve.</p>
            <span className="homepage-service-choice-arrow" aria-hidden="true">↗</span>
          </Link>

          <Link className="homepage-service-choice" href="/migrate">
            <h3 className="homepage-service-choice-title">Migrate</h3>
            <p>Move your codebase to safe, idiomatic Rust with an expert guide.</p>
            <span className="homepage-service-choice-arrow" aria-hidden="true">↗</span>
          </Link>

          <article
            className="homepage-service-choice homepage-service-choice-disabled"
            aria-disabled="true"
          >
            <h3 className="homepage-service-choice-title">Consult</h3>
            <p>Get focused guidance on Rust architecture, performance, and technical decisions.</p>
          </article>

          <article
            className="homepage-service-choice homepage-service-choice-disabled"
            aria-disabled="true"
          >
            <h3 className="homepage-service-choice-title">Hire</h3>
            <p>Bring experienced Rust engineering to your team or project.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
