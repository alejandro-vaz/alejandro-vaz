type CallToActionProps = {
    titleId: string;
    title: string;
    description: string;
    href: string;
    linkText: string;
    eyebrow?: string;
    secondaryHref?: string;
    secondaryText?: string;
};

export default function CallToAction({
    titleId,
    title,
    description,
    href,
    linkText,
    eyebrow = "LET’S TALK",
    secondaryHref,
    secondaryText,
}: CallToActionProps) {
    return (
        <section className="migration-cta" aria-labelledby={titleId}>
            <div className="migration-cta-card">
                <div className="migration-cta-copy">
                    <span className="section-eyebrow">{eyebrow}</span>
                    <h2 id={titleId}>{title}</h2>
                    <p>{description}</p>
                </div>
                <div className="migration-cta-actions">
                    <a className="migration-cta-link" href={href} target="_blank" rel="noreferrer">
                        {linkText} <span aria-hidden="true">↗</span>
                    </a>
                    {secondaryHref && secondaryText ? (
                        <a className="migration-cta-secondary" href={secondaryHref}>
                            {secondaryText}
                        </a>
                    ) : null}
                </div>
            </div>
        </section>
    );
}
