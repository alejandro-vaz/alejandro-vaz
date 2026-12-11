"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePageNavigation } from "./page-transition";

const pages = [
  { href: "/learn", label: "Learn" },
  { href: "/maintain", label: "Maintain" },
  { href: "/migrate", label: "Migrate" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export default function SiteNav() {
  const pathname = usePathname();
  const navigate = usePageNavigation();

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        {pathname === "/" ? (
          <span
            className="site-brand site-brand-current"
            aria-current="page"
            aria-disabled="true"
          >
            Alejandro Vaz
          </span>
        ) : (
          <Link
            className="site-brand"
            href="/"
            onNavigate={(event) => {
              event.preventDefault();
              navigate("/");
            }}
          >
            Alejandro Vaz
          </Link>
        )}

        <div className="site-links">
          {pages.map(({ href, label }) => {
            const isCurrentPage =
              pathname === href ||
              (href !== "/blog" && pathname.startsWith(`${href}/`));

            return isCurrentPage ? (
              <span
                key={href}
                className="site-link-current"
                aria-current="page"
                aria-disabled="true"
              >
                {label}
              </span>
            ) : (
              <Link
                key={href}
                href={href}
                onNavigate={(event) => {
                  event.preventDefault();
                  navigate(href);
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
