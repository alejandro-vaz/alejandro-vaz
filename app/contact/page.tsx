export default function Contact() {
  return (
    <main className="page-shell">
      <section className="contact-page" aria-labelledby="contact-page-title">
        <div className="contact-intro">
          <span className="contact-eyebrow">CONTACT</span>
          <h1 className="contact-page-title" id="contact-page-title">
            <strong>Talk</strong>{" "}to me.
          </h1>
          <p>Choose the way that works for you.</p>
        </div>

        <nav className="contact-methods" aria-label="Ways to contact Alejandro">
          <a
            className="contact-method"
            href="mailto:alejandro.vaz.myt@gmail.com?body=Hello%20Alejandro%2C%0A%0A"
          >
            <span className="contact-method-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                <path d="m4.5 7 7.5 6 7.5-6" />
              </svg>
            </span>
            <span className="contact-method-copy">
              <span className="contact-method-label">Email</span>
              <span className="contact-method-value">alejandro.vaz.myt@gmail.com</span>
            </span>
            <span className="contact-method-arrow" aria-hidden="true">↗</span>
          </a>

          <a
            className="contact-method"
            href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/coffee"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-method-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="4" y="5.5" width="16" height="15" rx="2" />
                <path d="M8 3.5v4M16 3.5v4M4 10h16M8 14h2m4 0h2m-8 3h2" />
              </svg>
            </span>
            <span className="contact-method-copy">
              <span className="contact-method-label">Schedule a coffee chat</span>
              <span className="contact-method-value">Cal.com</span>
            </span>
            <span className="contact-method-arrow" aria-hidden="true">↗</span>
          </a>

          <a
            className="contact-method"
            href="https://www.linkedin.com/in/alejandro--vaz"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-method-icon contact-method-icon-linkedin" aria-hidden="true">
              in
            </span>
            <span className="contact-method-copy">
              <span className="contact-method-label">LinkedIn</span>
              <span className="contact-method-value">in/alejandro--vaz</span>
            </span>
            <span className="contact-method-arrow" aria-hidden="true">↗</span>
          </a>
        </nav>
      </section>
    </main>
  );
}
