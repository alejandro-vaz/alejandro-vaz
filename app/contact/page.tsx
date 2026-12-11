export default function Contact() {
  return (
    <main className="page-shell">
      <section className="contact-page" aria-labelledby="contact-page-title">
        <h1 className="contact-page-title" id="contact-page-title">
          Contact me
        </h1>

        <ul className="contact-methods">
          <li>
            <a href="mailto:alejandro.vaz.myt@gmail.com?body=Hello%20Alejandro%2C%0A%0A">
              alejandro.vaz.myt@gmail.com
            </a>
          </li>
          <li>
            <a
              href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/meet"
              target="_blank"
              rel="noreferrer"
            >
              Cal.com
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/alejandro--vaz"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/alejandro--vaz
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
