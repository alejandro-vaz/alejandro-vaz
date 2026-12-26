import CallToAction from "../include/cta";
import Timeline from "../include/timeline";
import Testimonials from "../include/testimonials";
import Hero from "./hero";

export default function Maintain() {
    return (
        <main className="migration-page">
            <Hero />
            <Timeline
                titleId="maintenance-process-title"
                title="From first review to steady maintenance."
                ariaLabel="Maintenance steps"
                steps={[
                    {
                        title: "Discovery Call",
                        description: (
                            <>
                                <strong>You tell me</strong> about your codebase, its goals, and the challenges you’re facing.
                                We can sign a Non-Disclosure Agreement before discussing sensitive details.
                            </>
                        ),
                    },
                    {
                        title: "Repository and Community Review",
                        description: (
                            <>
                                I review the code, open issues and pull requests, release history, and community
                                activity to <strong>understand the project and its maintenance needs.</strong>
                            </>
                        ),
                    },
                    {
                        title: "Clear the Backlog and Mobilize Contributors",
                        description: (
                            <>
                                I <strong>work through the agreed initial backlog, improve the contributor experience,</strong>
                                and help contributors find clear ways to get involved.
                            </>
                        ),
                    },
                    {
                        title: "Ongoing Project Maintenance",
                        description: (
                            <>
                                I <strong>continuously review contributions, triage issues, prepare releases, and open
                                issues</strong> to track follow-up work and keep the project moving.
                            </>
                        ),
                    },
                ]}
            />
            <Testimonials names={["Gaurav Pawar", "Khashayar Fereidani"]} />
            <CallToAction
                titleId="maintenance-cta-title"
                title="Let’s talk about your maintenance needs."
                description="Call me to discuss how I can keep your Rust codebase reliable and well maintained."
                href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/maintenance"
                linkText="Book a call"
                secondaryHref="mailto:me@alejandrovaz.es?body=Hello%20Alejandro%2C%0A%0A"
                secondaryText="Or email me instead"
            />
        </main>
    );
}
