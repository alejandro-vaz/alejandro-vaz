"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import { usePathname } from "next/navigation";

const signupStorageKey = "newsletter-signup-submitted";

export default function Newsletter() {
    const pathname = usePathname();
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [isReady, setIsReady] = useState(false);
    const [isRendered, setIsRendered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isDismissed, setIsDismissed] = useState(false);
    const [hasWaited, setHasWaited] = useState(false);
    const [hasReachedAbout, setHasReachedAbout] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        setHasSubmitted(window.localStorage.getItem(signupStorageKey) === "true");
        setIsReady(true);
    }, []);

    useEffect(() => {
        const timeout = window.setTimeout(() => setHasWaited(true), 5000);
        return () => window.clearTimeout(timeout);
    }, []);

    useEffect(() => {
        setHasReachedAbout(false);

        if (pathname !== "/") {
            return;
        }

        const aboutSection = document.querySelector(".about-section");
        if (!aboutSection) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasReachedAbout(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 },
        );

        observer.observe(aboutSection);
        return () => observer.disconnect();
    }, [pathname]);

    useEffect(() => {
        const shouldShow =
            isReady &&
            !hasSubmitted &&
            !isDismissed &&
            (pathname === "/contact" ||
                (pathname === "/" && hasWaited && hasReachedAbout));

        if (shouldShow) {
            setIsRendered(true);
            const timeout = window.setTimeout(() => setIsVisible(true), 20);
            return () => window.clearTimeout(timeout);
        }

        setIsVisible(false);
        const timeout = window.setTimeout(() => setIsRendered(false), 300);
        return () => window.clearTimeout(timeout);
    }, [pathname, isReady, hasSubmitted, isDismissed, hasWaited, hasReachedAbout]);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);
        const email = String(formData.get("email") ?? "");

        try {
            const response = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (!response.ok) {
                const result = (await response.json().catch(() => null)) as { error?: string } | null;
                throw new Error(result?.error ?? "Subscription failed. Please try again.");
            }

            try {
                window.localStorage.setItem(signupStorageKey, "true");
            } catch {
                // Keep the current page state usable when browser storage is unavailable.
            }

            setHasSubmitted(true);
        } catch (submitError) {
            setError(
                submitError instanceof Error
                    ? submitError.message
                    : "Subscription failed. Please try again.",
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    if (!isRendered) {
        return null;
    }

    return (
        <aside
            className={`newsletter-signup${isVisible ? " newsletter-signup-visible" : ""}`}
            aria-label="Newsletter signup"
            aria-hidden={!isVisible}
            inert={!isVisible}
        >
            <button
                className="newsletter-dismiss"
                type="button"
                aria-label="Dismiss newsletter signup"
                onClick={() => setIsDismissed(true)}
            >
                <span aria-hidden="true">×</span>
            </button>
            <span className="newsletter-title">Rust insights &amp; news from me</span>
            <form
                className="newsletter-form"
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
                <button className="action-button newsletter-submit" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Subscribing…" : "Subscribe"}
                </button>
            </form>
            {error && <p className="newsletter-error" role="alert">{error}</p>}
        </aside>
    );
}
