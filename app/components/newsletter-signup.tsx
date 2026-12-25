"use client";

import { useEffect, useState, type FormEvent } from "react";

const signupStorageKey = "newsletter-signup-submitted";

export default function NewsletterSignup() {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setHasSubmitted(window.localStorage.getItem(signupStorageKey) === "true");
    setIsReady(true);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    try {
      window.localStorage.setItem(signupStorageKey, "true");
    } catch {
      // Keep the current page state usable when browser storage is unavailable.
    }

    setHasSubmitted(true);
  }

  if (!isReady || hasSubmitted) {
    return null;
  }

  return (
    <aside className="newsletter-signup" aria-labelledby="newsletter-title">
      <div className="newsletter-copy">
        <span className="newsletter-eyebrow">NOTES FROM THE RUST ECOSYSTEM</span>
        <h2 className="newsletter-title" id="newsletter-title">
          Get the occasional email.
        </h2>
        <p className="newsletter-description">
          Practical Rust thoughts, updates, and things I find useful.
        </p>
      </div>

      <form
        className="newsletter-form"
        method="post"
        action="https://buttondown.com/api/emails/embed-subscribe/alejandrovaz"
        onSubmit={handleSubmit}
      >
        <label className="newsletter-label" htmlFor="bd-email">
          Email address
        </label>
        <div className="newsletter-input-row">
          <input
            className="newsletter-input"
            id="bd-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
          <button className="newsletter-submit" type="submit">
            Subscribe <span aria-hidden="true">↗</span>
          </button>
        </div>
        <p className="newsletter-note">
          This remembers your signup on this device. Newsletter delivery isn&apos;t connected yet.
        </p>
      </form>
    </aside>
  );
}
