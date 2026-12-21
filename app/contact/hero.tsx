type ContactHeroProps = {
  eyebrow: string;
  title: string;
  titleId: string;
  heading: "h1" | "h2";
};

export default function ContactHero({ eyebrow, title, titleId, heading }: ContactHeroProps) {
  const Heading = heading;

  return (
    <header className="contact-intro">
      <span className="section-eyebrow">{eyebrow}</span>
      <Heading className="contact-page-title" id={titleId}>
        {title}
      </Heading>
    </header>
  );
}
