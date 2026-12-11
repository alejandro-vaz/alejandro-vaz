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

      <section className="contact-section" aria-labelledby="contact-title">
        <h2 className="contact-heading" id="contact-title">
          Get in touch
        </h2>

        <div className="contact-options">
          <a
            className="contact-option"
            href="mailto:alejandro.vaz.myt@gmail.com?body=Hello%20Alejandro%2C%0A%0A"
          >
            <span className="contact-option-label">Email</span>
            <span className="contact-option-title">alejandro.vaz.myt@gmail.com</span>
            <span className="contact-option-detail">
              Opens a message starting with “Hello Alejandro,”
            </span>
          </a>

          <a
            className="contact-option"
            href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/meet"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-option-label">Meeting</span>
            <span className="contact-option-title">Meet me</span>
            <span className="contact-option-detail">Choose a time to talk</span>
          </a>
        </div>
      </section>
    </main>
  );
}
