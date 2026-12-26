import Image from "next/image";
import CallToAction from "../include/cta";
import Testimonials, { TestimonialCard } from "../include/testimonials";

const stack = [
    { name: "Rust", mark: "Rs" },
    { name: "SQL", mark: "SQL" },
    { name: "Go", mark: "Go" },
    { name: "Java", mark: "J" },
    { name: "C#", mark: "C#" },
    { name: "WebAssembly", mark: "WASM" },
    { name: "x86 Assembly", mark: "x86" },
    { name: "Shell Scripting", mark: "$ _" },
    { name: "Python", mark: "Py" },
    { name: "TypeScript", mark: "TS" },
    { name: "PHP", mark: "PHP" },
];

export default function Hire() {
    return (
        <main className="page-shell hire-shell">
            <section className="hire-hero" aria-labelledby="hire-title">
                <div className="hire-copy">
                    <span className="section-eyebrow">RUST ENGINEER</span>
                    <h1 className="hire-title" id="hire-title">
                        <span className="hire-title-line">Include me on</span>
                        <span className="hire-title-line">
                            <strong>your team</strong>
                        </span>
                    </h1>
                    <div className="hire-actions">
                        <a className="action-button hire-button" href="/cv.pdf">
                            Take a look at my CV
                        </a>
                        <a
                            className="action-button hire-button"
                            href="https://www.linkedin.com/in/alejandro--vaz"
                            target="_blank"
                            rel="noreferrer"
                        >
                            See my LinkedIn
                        </a>
                    </div>
                </div>

                <div className="hire-showcase">
                    <TestimonialCard name="Khashayar Fereidani" className="hire-featured-testimonial" />
                </div>
            </section>

            <section className="hire-stack-section" aria-labelledby="hire-stack-title">
                <header className="hire-stack-heading">
                    <span className="section-eyebrow">MY TOOLKIT</span>
                    <h2 className="hire-section-title" id="hire-stack-title">
                        I like knowing what happens at every layer.
                    </h2>
                    <p>
                        Rust is home base. I also work comfortably across databases, runtimes,
                        application code, and the shell around it.
                    </p>
                </header>

                <div className="hire-stack-stage" aria-hidden="true">
                    <div className="hire-stack-feed-line" />
                    <Image className="hire-stack-ferris" src="/ferris.svg" alt="" width={1200} height={800} />
                    <div className="hire-stack-balls">
                        {stack.map((technology, index) => (
                            <span className="hire-stack-ball" key={technology.name} data-ball={index + 1}>
                                <span className="hire-stack-ball-mark">{technology.mark}</span>
                            </span>
                        ))}
                    </div>
                    <span className="hire-stack-caption">a little of everything, a lot of Rust</span>
                </div>

                <ul className="hire-stack-list" aria-label="Programming languages and technologies">
                    {stack.map(({ name }) => <li key={name}>{name}</li>)}
                </ul>
            </section>

            <section className="hire-smallvec-section" aria-labelledby="hire-smallvec-title">
                <div className="hire-smallvec-copy">
                    <span className="section-eyebrow">OPEN-SOURCE LEADERSHIP</span>
                    <h2 className="hire-section-title" id="hire-smallvec-title">
                        SmallVec 2.0 shipped. 🎉
                    </h2>
                    <p>
                        I stepped into SmallVec during a long maintenance gap, rebuilt its contributor
                        community, cleared the backlog, and helped bring its next major release across
                        the line. Today it sits in the Rust compiler, Chromium, Android, and the
                        Hyper/Axum ecosystem.
                    </p>
                    <div className="hire-release-note">
                        <span className="hire-release-dot" aria-hidden="true" />
                        <span>v2.0.0 released December 25, 2026</span>
                    </div>
                    <dl className="hire-impact-stats">
                        <div>
                            <dt>1.7B+</dt>
                            <dd>downloads</dd>
                        </div>
                        <div>
                            <dt>175K</dt>
                            <dd>dependents</dd>
                        </div>
                        <div>
                            <dt>30th</dt>
                            <dd>most downloaded crate</dd>
                        </div>
                    </dl>
                </div>

                <figure className="hire-download-chart">
                    <div className="hire-download-chart-frame">
                        <Image
                            src="/image.png"
                            alt="SmallVec version downloads during its 2.0 release cycle, showing daily downloads by stable, release candidate, beta, and other versions."
                            fill
                            sizes="(max-width: 820px) 100vw, 58vw"
                        />
                    </div>
                    <figcaption>SmallVec downloads through the v2 release cycle.</figcaption>
                </figure>
            </section>

            <section className="hire-research-section" aria-labelledby="hire-research-title">
                <header className="hire-research-heading">
                    <span className="section-eyebrow">BEYOND THE CRATE</span>
                    <h2 className="hire-section-title" id="hire-research-title">
                        From language theory to software people use.
                    </h2>
                </header>
                <div className="hire-research-grid">
                    <article className="hire-research-card">
                        <span className="hire-research-index">01 / COMPILERS</span>
                        <h3>Built a language from the parser up.</h3>
                        <p>
                            Designed Mathsys as a multi-stage compiler with a bytecode runtime, then
                            moved the compiler to Rust and published the research behind it.
                        </p>
                    </article>
                    <article className="hire-research-card">
                        <span className="hire-research-index">02 / RUNTIMES</span>
                        <h3>Made Rust cross the boundary.</h3>
                        <p>
                            Designed a WebAssembly runtime with on-demand JavaScript bindings, plus
                            native x86 assembly bindings for the same project.
                        </p>
                    </article>
                    <article className="hire-research-card">
                        <span className="hire-research-index">03 / PRODUCT</span>
                        <h3>Kept the whole product moving.</h3>
                        <p>
                            Modernized Abscissa from PHP and CSS to a TypeScript and React frontend,
                            and built its database-backed account features.
                        </p>
                    </article>
                </div>
            </section>

            <Testimonials names={["Gaurav Pawar"]} className="hire-gaurav-testimonial" />
            <CallToAction
                titleId="hire-cta-title"
                title="Ready to interview me?"
                description="Let’s talk about your team and how I can contribute."
                href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/coffee"
                linkText="Interview me"
            />
        </main>
    );
}
