export default function Hero(properties: {
    eyebrow: string;
    title: string;
    titleId: string;
    heading: "h1" | "h2";
}) {
    const Heading = properties.heading;

    return (
        <header className="contact-intro">
            <span className="section-eyebrow">{properties.eyebrow}</span>
            <Heading className="contact-page-title" id={properties.titleId}>
                {properties.title}
            </Heading>
        </header>
    );
}
