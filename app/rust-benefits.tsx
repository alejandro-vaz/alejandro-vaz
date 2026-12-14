"use client";

import { useState } from "react";

const benefits = [
  {
    title: "Economic efficiency",
    description: "Fewer servers, less infrastructure, higher uptime.",
  },
  {
    title: "Risk management",
    description: "Fewer catastrophic bugs through memory safety.",
  },
];

type Direction = "forward" | "backward";

export default function RustBenefits() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>("forward");

  function move(direction: Direction) {
    setDirection(direction);
    setActiveIndex((current) =>
      (current + (direction === "forward" ? 1 : -1) + benefits.length) % benefits.length,
    );
  }

  const benefit = benefits[activeIndex];

  return (
    <section className="rust-section" aria-labelledby="rust-title">
      <h2 className="rust-title" id="rust-title">Why Rust?</h2>

      <div className="rust-carousel" role="group" aria-roledescription="carousel" aria-label="Benefits of Rust">
        <div
          className={`rust-benefit-slide rust-benefit-slide-${direction}`}
          key={activeIndex}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${benefits.length}`}
          aria-live="polite"
        >
          <span className="rust-benefit-dot" aria-hidden="true" />
          <div className="rust-benefit-copy">
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        </div>

        <div className="rust-carousel-controls">
          <span className="rust-carousel-count" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")}
            <span> / {String(benefits.length).padStart(2, "0")}</span>
          </span>
          <div className="rust-carousel-buttons">
            <button
              className="rust-carousel-button"
              type="button"
              aria-label="Previous benefit"
              onClick={() => move("backward")}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              className="rust-carousel-button"
              type="button"
              aria-label="Next benefit"
              onClick={() => move("forward")}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
