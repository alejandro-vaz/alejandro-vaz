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
    <aside className="newsletter-signup" aria-label="Newsletter signup">
      <span className="newsletter-title">Newsletter</span>
      <form
        className="newsletter-form"
        method="post"
        action="https://buttondown.com/api/emails/embed-subscribe/alejandrovaz"
        onSubmit={handleSubmit}
      >
        <label className="newsletter-visually-hidden" htmlFor="bd-email">
          Email address
        </label>
        <input
          className="newsletter-input"
          id="bd-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          required
        />
        <button className="newsletter-submit" type="submit">
          Subscribe
        </button>
      </form>
    </aside>
  );
}
