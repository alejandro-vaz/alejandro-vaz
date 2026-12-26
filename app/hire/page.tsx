import CallToAction from "../include/cta";
import Testimonials, { TestimonialCard } from "../include/testimonials";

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
                    <TestimonialCard name="Khashayar Fereidani" className="hire-featured-testimonial" />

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
