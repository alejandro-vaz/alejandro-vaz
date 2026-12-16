type CallToActionProps = {
  titleId: string;
  title: string;
  description: string;
  href: string;
  linkText: string;
  eyebrow?: string;
};

export default function CallToAction({
  titleId,
  title,
  description,
  href,
  linkText,
  eyebrow = "LET’S TALK",
}: CallToActionProps) {
  return (
    <section className="migration-cta" aria-labelledby={titleId}>
      <div className="migration-cta-card">
        <div className="migration-cta-copy">
          <span className="migration-process-eyebrow">{eyebrow}</span>
          <h2 id={titleId}>{title}</h2>
          <p>{description}</p>
        </div>
        <a className="migration-cta-link" href={href} target="_blank" rel="noreferrer">
          {linkText} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
