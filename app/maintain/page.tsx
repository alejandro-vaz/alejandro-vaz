import Image from "next/image";
import CallToAction from "../components/call-to-action";

export default function Maintain() {
  return (
    <main className="migration-page">
      <section className="migration-hero" aria-labelledby="maintenance-title">
        <h1 className="migration-title maintenance-title" id="maintenance-title">
          <span className="migration-title-line">
            Reliable, <strong>expert</strong>
          </span>
          <span className="migration-title-line">Rust codebase maintenance</span>
        </h1>
      </section>
      <section className="migration-process" aria-labelledby="maintenance-process-title">
        <header className="migration-process-heading">
          <span className="section-eyebrow">THE PROCESS</span>
          <h2 id="maintenance-process-title">
            From first review to steady maintenance.
          </h2>
        </header>

        <ol className="migration-timeline" aria-label="Maintenance steps">
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">01</span>
            <div>
              <h3>Discovery Call</h3>
              <p>
                <strong>You tell me</strong> about your codebase, its goals, and the challenges you’re facing.
                We can sign a Non-Disclosure Agreement before discussing sensitive details.
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">02</span>
            <div>
              <h3>Repository and Community Review</h3>
              <p>
                I review the code, open issues and pull requests, release history, and community
                activity to <strong>understand the project and its maintenance needs.</strong>
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">03</span>
            <div>
              <h3>Clear the Backlog and Mobilize Contributors</h3>
              <p>
                I <strong>work through the agreed initial backlog, improve the contributor experience,</strong>
                and help contributors find clear ways to get involved.
              </p>
            </div>
          </li>
          <li className="migration-timeline-step">
            <span className="migration-timeline-number" aria-hidden="true">04</span>
            <div>
              <h3>Ongoing Project Maintenance</h3>
              <p>
                I <strong>continuously review contributions, triage issues, prepare releases, and open
                issues</strong> to track follow-up work and keep the project moving.
              </p>
            </div>
          </li>
        </ol>
      </section>
      <section
        className="testimonial-section"
        aria-labelledby="maintenance-testimonial-title"
      >
        <header className="testimonial-heading">
          <span className="section-eyebrow">FEEDBACK</span>
          <h2 className="testimonial-title" id="maintenance-testimonial-title">
            Testimonials
          </h2>
        </header>

        <figure className="testimonial-card">
          <figcaption className="testimonial-attribution">
            <Image
              className="testimonial-avatar"
              src="/gaurav-pawar.jpg"
              alt="Gaurav Pawar"
              width={56}
              height={56}
            />
            <div className="testimonial-attribution-copy">
              <a
                className="testimonial-name"
                href="https://www.linkedin.com/in/gauravpawar101/"
                target="_blank"
                rel="noreferrer"
              >
                Gaurav Pawar
              </a>
              <span className="testimonial-role">
                Open Source Maintainer · SmallVec
              </span>
            </div>
            <span className="testimonial-mark" aria-hidden="true">“</span>
          </figcaption>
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
        </figure>

        <figure className="testimonial-card">
          <figcaption className="testimonial-attribution">
            <Image
              className="testimonial-avatar"
              src="/khashayar-fereidani.png"
              alt="Khashayar Fereidani"
              width={56}
              height={56}
            />
            <div className="testimonial-attribution-copy">
              <a
                className="testimonial-name"
                href="https://www.linkedin.com/in/fereidani/"
                target="_blank"
                rel="noreferrer"
              >
                Khashayar Fereidani
              </a>
              <span className="testimonial-role">Security Researcher</span>
            </div>
            <span className="testimonial-mark" aria-hidden="true">“</span>
          </figcaption>
          <blockquote className="testimonial-quote">
            <p>
              I had the pleasure of working with Alejandro Vaz on smallvec v2, and it was a really good experience.
            </p>
            <p>
              Some people write code like they are building a wall around themselves. Alejandro builds bridges. <strong>He works on the code, but he also works on the space between people:</strong> he explains his ideas clearly, he listens, and he <strong>makes sure everyone on the team is heard.</strong> In open source, where most talk happens in short comments between strangers, this is rare and very valuable.
            </p>
            <p>
              He also <strong>has a real hunger to grow.</strong> He asks good questions, <strong>takes feedback well,</strong> and comes back better each time. You can see that <strong>he cares about the work, and even more about the people doing it.</strong>
            </p>
            <p>
              <strong>Any team that gets Alejandro gets a good engineer and a better place to work.</strong> I am happy to recommend him, and I am sure the bridges he builds will carry him far.
            </p>
          </blockquote>
        </figure>
      </section>
      <CallToAction
        titleId="maintenance-cta-title"
        title="Let’s talk about your maintenance needs."
        description="Call me to discuss how I can keep your Rust codebase reliable and well maintained."
        href="https://cal.com/alejandro-luis-vaz-mayato-87giz2/maintenance"
        linkText="Book a call"
        secondaryHref="mailto:alejandro.vaz.myt@gmail.com?body=Hello%20Alejandro%2C%0A%0A"
        secondaryText="Or email me instead"
      />
    </main>
  );
}
