import Image from "next/image";
import CallToAction from "../include/cta";
import Testimonials from "../include/testimonials";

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
                </div>

                <div className="hire-showcase">
                    <div className="hire-visual">
                        <Image
                            className="hire-ferris-image"
                            src="/ferris.svg"
                            alt="Ferris, the Rust mascot"
                            width={1200}
                            height={800}
                        />
                        <div className="hire-portrait">
                            <Image
                                className="hire-portrait-image"
                                src="/github-avatar.jpg"
                                alt="Alejandro Vaz"
                                fill
                                sizes="(max-width: 820px) 55vw, 250px"
                            />
                        </div>
                    </div>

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
            </section>
            <Testimonials names={["Khashayar Fereidani", "Gaurav Pawar"]} />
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
