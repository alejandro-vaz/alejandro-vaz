import Image from "next/image";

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
            src="/self.jpg"
            alt="Alejandro Vaz taking a mirror selfie"
            fill
            sizes="(max-width: 820px) 70vw, 410px"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-title">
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
              <h3>Maintainer of SmallVec</h3>
              <p>
                SmallVec has 1.6B downloads,{" "}
                170K dependents, and ranks as the{" "}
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
              <h3>Programming Language Researcher</h3>
              <p>
                I'm a <strong>compiler theory author on arXiv</strong>, researching and spreading technical knowledge.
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
              <h3>Hands-on, Human, Hard Work.</h3>
              <p>
                <strong>I work directly</strong> as a human being on your problems. Not someone subcontracted, not a random LLM, not casually. <strong>I put my heart into the work I do to get you your desired goal.</strong>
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
              <h3>Teach, Maintain, and Migrate Rust</h3>
              <p>
                I <strong>teach teams and individuals to use Rust well</strong>, <strong>maintain Rust</strong> projects, and
                guide <strong>migrations into Rust</strong>, to cover all your needs regarding your codebase.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="rust-section" aria-labelledby="rust-title">
        <h2 className="rust-title" id="rust-title">Why Rust?</h2>
        <ul className="rust-benefits">
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m16 3 10 4v8c0 7-4 11-10 14C10 26 6 22 6 15V7l10-4Z" />
              <path d="m11 16 3 3 7-7" />
            </svg>
            <span>Memory safety</span>
          </li>
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m18 3-12 16h9l-1 10L26 13h-9l1-10Z" />
            </svg>
            <span>Speed</span>
          </li>
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m11 8-8 8 8 8m10-16 8 8-8 8m-2-19-6 22" />
            </svg>
            <span>Idiomatic coding</span>
          </li>
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="11" height="10" rx="2" />
              <rect x="18" y="4" width="11" height="10" rx="2" />
              <rect x="10.5" y="18" width="11" height="10" rx="2" />
              <path d="M8.5 14v2h15v-2m-7.5 2v2" />
            </svg>
            <span>Modularity</span>
          </li>
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M27 5C16 5 7 11 6 21c-.5 4 2.5 7 6.5 6C23 25 28 16 27 5Z" />
              <path d="M5 28 20 13m-8 8-1-6m7 0 6 1" />
            </svg>
            <span>Low overhead</span>
          </li>
        </ul>
      </section>

      <section className="testimonial-section" aria-labelledby="testimonial-title">
        <header className="testimonial-heading">
          <h2 className="testimonial-title" id="testimonial-title">
            What people I’ve worked with say.
          </h2>
        </header>

        <figure className="testimonial-card">
          <span className="testimonial-mark" aria-hidden="true">“</span>
          <blockquote className="testimonial-quote">
            <p>
              Alejandro has been a great dev, working with him has taught me many things.
              While we maintained smallvec, he was always proactive, and especially with his
              vision that has greatly <strong>increased smallvec usage</strong> and also as a co-maintainer, I
              believe the v2 releases success is mainly due to that.
            </p>
            <p>
              He is a great partner who <strong>can think long term</strong> and his engineering skills are
              top tier. An understatement, that <strong>he can take really direct a product to
              success purely due to his skills and leadership.</strong>
            </p>
          </blockquote>
          <figcaption className="testimonial-attribution">
            <a className="testimonial-name" href="https://www.linkedin.com/in/gauravpawar101/" target="_blank" rel="noreferrer">
              Gaurav Pawar
            </a>
            <span className="testimonial-role">Open Source Maintainer · SmallVec</span>
          </figcaption>
        </figure>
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
