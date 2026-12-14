import Image from "next/image";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 className="hero-title" id="hero-title">
            <span className="hero-title-line">Fast and</span>
            <span className="hero-title-line">
              <button
                className="hero-human-trigger"
                type="button"
                aria-describedby="human-tooltip"
                aria-label="human"
              >
                human
                <span className="hero-tooltip" id="human-tooltip" role="tooltip">
                  human-powered, from a human being to human beings
                </span>
              </button>
            </span>
            <span className="hero-title-line">Rust consulting</span>
          </h1>
        </div>

        <div className="hero-portrait">
          <Image
            className="hero-portrait-image"
            src="/self.jpg"
            alt="Alejandro Vaz taking a mirror selfie"
            fill
            sizes="(max-width: 820px) 70vw, 410px"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-title">
        <header className="about-heading">
          <span className="about-eyebrow">WHO I AM · WHY ME</span>
          <h2 className="about-title" id="about-title">
            Rust experience, built around people.
          </h2>
          <p className="about-intro">
            I bring deep Rust ecosystem experience to practical engineering that works for
            the people who use it.
          </p>
        </header>

        <div className="about-list">
          <article className="about-item">
            <span className="about-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                <path d="m24 5 16 9v19l-16 9-16-9V14l16-9Z" />
                <path d="m8 14 16 9 16-9M24 23v19M16 9.5l16 9M32 9.5l-16 9" />
              </svg>
            </span>
            <div className="about-copy">
              <span className="about-label">ECOSYSTEM IMPACT</span>
              <h3>I maintain smallvec</h3>
              <p>
                smallvec has <strong>1.6B downloads</strong>,{" "}
                <strong>170K dependents</strong>, and ranks as the{" "}
                <strong>30th most used crate in the Rust ecosystem</strong>.
              </p>
            </div>
          </article>

          <article className="about-item about-item-reversed">
            <span className="about-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 6h16l8 8v28H13a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z" />
                <path d="M29 6v9h8M17 23h16M17 29h16M17 35h11" />
              </svg>
            </span>
            <div className="about-copy">
              <span className="about-label">RESEARCH</span>
              <h3>I bring research into engineering</h3>
              <p>
                I’m an <strong>author on arXiv</strong>, bringing a research perspective to
                the design and evolution of real software.
              </p>
            </div>
          </article>

          <article className="about-item">
            <span className="about-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 25V12a3 3 0 0 1 6 0v10-13a3 3 0 0 1 6 0v13-10a3 3 0 0 1 6 0v10-7a3 3 0 0 1 6 0v12c0 8-5 13-13 13h-2c-5 0-8-2-11-6l-7-9a3 3 0 0 1 5-4l4 4Z" transform="translate(-3 -2) scale(.96)" />
                <path d="M11 8c2-2 4-3 7-3m19 3c-2-2-4-3-7-3" />
              </svg>
            </span>
            <div className="about-copy">
              <span className="about-label">HOW I WORK</span>
              <h3>Hands-on. Hard work. Human.</h3>
              <p>
                I work directly in the code, put in the effort to solve hard problems, and
                collaborate with the people who will live with the result.
              </p>
            </div>
          </article>

          <article className="about-item about-item-reversed">
            <span className="about-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="8" width="38" height="27" rx="4" />
                <path d="m14 18 5 4-5 4m10 1h9M17 41h14m-7-6v6" />
              </svg>
            </span>
            <div className="about-copy">
              <span className="about-label">WHAT I DO</span>
              <h3>Teach, maintain, and migrate Rust</h3>
              <p>
                I <strong>teach teams to use Rust well</strong>, maintain Rust projects, and
                guide <strong>migrations into Rust</strong>—adapting to the codebase and the
                people behind it.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="contact-section" aria-labelledby="contact-title">
        <h2 className="contact-heading" id="contact-title">
          Talk to me
        </h2>

        <p className="contact-copy">
          Email me at{" "}
          <a href="mailto:alejandro.vaz.myt@gmail.com?body=Hello%20Alejandro%2C%0A%0A">
            alejandro.vaz.myt@gmail.com
          </a>{" "}
          or <a
            href="https://cal.com/alejandro-luis-vaz-mayato-87giz2"
            target="_blank"
            rel="noreferrer"
          >
            meet me on Cal.com
          </a>.
        </p>
      </section>
    </main>
  );
}
