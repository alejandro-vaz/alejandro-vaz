"use client";

import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function shareArticle() {
    const userAgent = navigator.userAgent;
    const isMobile =
      /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent) ||
      (/Macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1);

    if (isMobile && navigator.share) {
      try {
        await navigator.share({ title: document.title, url: window.location.href });
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Unable to share this article", error);
        }
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy the article link", error);
    }
  }

  return (
    <button className="blog-share-button" type="button" onClick={shareArticle}>
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 13V3m0 0L6.5 6.5M10 3l3.5 3.5M4 10.5v5h12v-5" />
      </svg>
      <span>{copied ? "Copied" : "Share"}</span>
    </button>
  );
}
