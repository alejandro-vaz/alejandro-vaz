import Image from "next/image";

const testimonials = {
    "Gaurav Pawar": {
        image: "/gaurav-pawar.jpg",
        linkedin: "https://www.linkedin.com/in/gauravpawar101/",
        role: "Open Source Maintainer",
        company: "SmallVec",
        quote: (
            <>
                <p>
                    Alejandro has been a great dev, working with him has taught me many things.
                    While we maintained smallvec, he was always proactive, and especially with his
                    vision that has greatly <strong>increased smallvec usage</strong> and also as a
                    co-maintainer, I believe the v2 releases success is mainly due to that.
                </p>
                <p>
                    He is a great partner who <strong>can think long term</strong> and his engineering
                    skills are top tier. An understatement, that <strong>he can take really direct a
                    product to success purely due to his skills and leadership.</strong>
                </p>
            </>
        ),
    },
    "Khashayar Fereidani": {
        image: "/khashayar-fereidani.png",
        linkedin: "https://www.linkedin.com/in/fereidani/",
        role: "Security Researcher",
        company: null,
        quote: (
            <>
                <p>
                    I had the pleasure of working with Alejandro Vaz on smallvec v2, and it was a
                    really good experience.
                </p>
                <p>
                    Some people write code like they are building a wall around themselves. Alejandro
                    builds bridges. <strong>He works on the code, but he also works on the space
                    between people:</strong> he explains his ideas clearly, he listens, and he
                    <strong> makes sure everyone on the team is heard.</strong> In open source, where
                    most talk happens in short comments between strangers, this is rare and very
                    valuable.
                </p>
                <p>
                    He also <strong>has a real hunger to grow.</strong> He asks good questions,
                    <strong> takes feedback well,</strong> and comes back better each time. You can see
                    that <strong>he cares about the work, and even more about the people doing it.</strong>
                </p>
                <p>
                    <strong>Any team that gets Alejandro gets a good engineer and a better place to
                    work.</strong> I am happy to recommend him, and I am sure the bridges he builds
                    will carry him far.
                </p>
            </>
        ),
    },
} as const;

export default function Testimonials({ names }: { names: (keyof typeof testimonials)[] }) {
    return (
        <section className="testimonial-section" aria-label="Testimonials">
            <header className="testimonial-heading">
                <span className="section-eyebrow">FEEDBACK</span>
                <h2 className="testimonial-title">Testimonials</h2>
            </header>

            {names.map((name) => {
                const testimonial = testimonials[name];

                return (
                    <figure className="testimonial-card" key={name}>
                        <figcaption className="testimonial-attribution">
                            <Image
                                className="testimonial-avatar"
                                src={testimonial.image}
                                alt={name}
                                width={56}
                                height={56}
                            />
                            <div className="testimonial-attribution-copy">
                                <a
                                    className="testimonial-name"
                                    href={testimonial.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {name}
                                </a>
                                <span className="testimonial-role">{testimonial.role}{testimonial.company && " @ " + testimonial.company}</span>
                            </div>
                            <span className="testimonial-mark" aria-hidden="true">“</span>
                        </figcaption>
                        <blockquote className="testimonial-quote">{testimonial.quote}</blockquote>
                    </figure>
                );
            })}
        </section>
    );
}
