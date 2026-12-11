"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Theme = "dark" | "light";

const pages = [
  { href: "/maintain", label: "Maintain" },
  { href: "/migrate", label: "Migrate" },
  { href: "/courses", label: "Courses" },
] as const;

export default function SiteNav() {
  const [theme, setTheme] = useState<Theme>("dark");
  const pathname = usePathname();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("site-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("site-theme", nextTheme);
  }

  const switchTo = theme === "dark" ? "light" : "dark";

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-brand" href="/" aria-label="Alejandro Vaz home">
          <span className="site-brand-mark" aria-hidden="true">
            AV
          </span>
          <span>Alejandro Vaz</span>
        </Link>

        <div className="site-links">
          {pages.map(({ href, label }) =>
            pathname === href ? (
              <span
                key={href}
                className="site-link-current"
                aria-current="page"
                aria-disabled="true"
              >
                {label}
              </span>
            ) : (
              <Link key={href} href={href}>
                {label}
              </Link>
            ),
          )}
        </div>

        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-pressed={theme === "light"}
          aria-label={`Switch to ${switchTo} mode`}
          title={`Switch to ${switchTo} mode`}
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" aria-hidden="true">
              <circle cx="12" cy="12" r="3.8" />
              <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2.5 12h2m15 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" aria-hidden="true">
              <path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.4 8.4 0 1 0 20.2 15.1Z" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  );
}
