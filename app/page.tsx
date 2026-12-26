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
                        src="/github-avatar.jpg"
                        alt="Alejandro Vaz's GitHub profile picture"
                        fill
                        sizes="(max-width: 820px) 70vw, 410px"
                        fetchPriority="high"
                    />
                </div>
            </section>

            <section className="about-section" aria-labelledby="about-title">
                <header className="about-heading">
                    <span className="about-eyebrow">ABOUT</span>
                    <h2 className="about-title" id="about-title">
                        Rust work with a human touch.
                    </h2>
                    <p className="about-intro">
                        I bring open source experience, research, and hands-on engineering to every project.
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
                            <h3>Maintainer of SmallVec</h3>
                            <p>
                                SmallVec has 1.6B downloads, 170K dependents, and ranks as the <strong>30th most used crate in the Rust ecosystem</strong>.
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
                                I&apos;m a <strong>compiler theory author on arXiv</strong>, researching and sharing technical knowledge.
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
                                <strong>I work directly</strong> on your problems, bringing care and focus to help you reach your goals.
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
                                I <strong>teach teams and individuals to use Rust well</strong>, maintain Rust projects, and guide migrations into Rust.
                            </p>
                        </div>
                    </article>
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
                    >
                        <h3 className="homepage-service-choice-title">Learn</h3>
                        <p>Build practical Rust skills with hands-on training for your team.</p>
                    </article>

                    <Link className="homepage-service-choice" href="/maintain">
                        <h3 className="homepage-service-choice-title">Maintain</h3>
                        <p>Keep your Rust codebase reliable, current, and ready to evolve.</p>
                        <span className="homepage-service-choice-arrow" aria-hidden="true">↗</span>
                    </Link>

                    <article className="homepage-service-choice homepage-service-choice-disabled">
                        <h3 className="homepage-service-choice-title">Migrate</h3>
                        <p>Move your codebase to safe, idiomatic Rust with an expert guide.</p>
                    </article>

                    <article
                        className="homepage-service-choice homepage-service-choice-disabled"
                    >
                        <h3 className="homepage-service-choice-title">Consult</h3>
                        <p>Get focused guidance on Rust architecture, performance, and technical decisions.</p>
                    </article>

                    <article
                        className="homepage-service-choice homepage-service-choice-disabled"
                    >
                        <h3 className="homepage-service-choice-title">Hire</h3>
                        <p>Bring experienced Rust engineering to your team or project.</p>
                    </article>
                </div>
            </section>
        </main>
    );
}
