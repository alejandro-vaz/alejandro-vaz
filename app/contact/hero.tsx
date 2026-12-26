export default function Hero({eyebrow, title, titleId, Heading}: {
    eyebrow: string;
    title: string;
    titleId: string;
    Heading: "h1" | "h2";
}) {
    return (
        <header className="contact-intro">
            <span className="section-eyebrow">{eyebrow}</span>
            <Heading className="contact-page-title" id={titleId}>
                {title}
            </Heading>
        </header>
    );
}
