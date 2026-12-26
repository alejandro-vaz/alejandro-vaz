import Hero from "./hero";

export default function Contact() {
    return (
        <main className="page-shell contact-shell">
            <div className="contact-page">
                <section className="contact-group" aria-labelledby="contact-page-title">
                    <Hero
                        eyebrow="CONTACT"
                        title="Talk to me."
                        titleId="contact-page-title"
                        heading="h1"
                    />
                    <nav className="contact-methods" aria-label="Ways to contact Alejandro">
                        <a
                            className="contact-method"
                            href="mailto:me@alejandrovaz.es?body=Hello%20Alejandro%2C%0A%0A"
                        >
                            <span className="contact-method-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                                    <path d="m4.5 7 7.5 6 7.5-6" />
                                </svg>
                            </span>
                            <span className="contact-method-copy">
                                <span className="contact-method-label">Email</span>
                                <span className="contact-method-value">me@alejandrovaz.es</span>
                            </span>
                            <span className="contact-method-arrow" aria-hidden="true">↗</span>
                        </a>
                        <a className="contact-method" href="tel:+34679983643">
                            <span className="contact-method-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                    <path d="M7.2 3.5h2.1l1.2 4.2-1.8 1.8a15 15 0 0 0 5.8 5.8l1.8-1.8 4.2 1.2v2.1a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5.2 5.7a2 2 0 0 1 2-2.2Z" />
                                </svg>
                            </span>
                            <span className="contact-method-copy">
                                <span className="contact-method-label">Phone</span>
                                <span className="contact-method-value">+34 679 98 36 43</span>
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
                                <span className="contact-method-label">Coffee chat</span>
                                <span className="contact-method-value">☕☕☕</span>
                            </span>
                            <span className="contact-method-arrow" aria-hidden="true">↗</span>
                        </a>
                    </nav>
                </section>
                <section className="contact-group contact-profiles" aria-labelledby="contact-profiles-title">
                    <Hero
                        eyebrow="ELSEWHERE"
                        title="My profiles."
                        titleId="contact-profiles-title"
                        heading="h2"
                    />
                    <nav className="contact-methods" aria-label="Alejandro's profiles">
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
                        <a
                            className="contact-method"
                            href="https://github.com/alejandro-vaz"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span className="contact-method-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.02c-3.1.68-3.76-1.31-3.76-1.31-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.98 1.88 3.15 1.42.1-.72.39-1.2.7-1.48-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.6 5.23-5.09 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                                </svg>
                            </span>
                            <span className="contact-method-copy">
                                <span className="contact-method-label">GitHub</span>
                                <span className="contact-method-value">github.com/alejandro-vaz</span>
                            </span>
                            <span className="contact-method-arrow" aria-hidden="true">↗</span>
                        </a>
                    </nav>
                </section>
            </div>
        </main>
    );
}
