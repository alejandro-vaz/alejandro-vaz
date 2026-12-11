import Image from "next/image";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 className="hero-title" id="hero-title">
            <span className="hero-title-line">Fast and</span>
            <span className="hero-title-line">
              <button
                className="hero-human-trigger"
                type="button"
                aria-describedby="human-tooltip"
                aria-label="human"
              >
                human
                <span className="hero-tooltip" id="human-tooltip" role="tooltip">
                  human-powered, from a human being to human beings
                </span>
              </button>
            </span>
            <span className="hero-title-line">Rust consulting</span>
          </h1>
        </div>

        <div className="hero-portrait">
          <Image
            className="hero-portrait-image"
            src="/self.jpg"
            alt="Alejandro Vaz taking a mirror selfie"
            fill
            sizes="(max-width: 820px) 70vw, 410px"
            fetchPriority="high"
          />
        </div>
      </section>
    </main>
  );
}
