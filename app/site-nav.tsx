"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/learn", label: "Learn", disabled: true },
  { href: "/maintain", label: "Maintain", disabled: false },
  { href: "/migrate", label: "Migrate", disabled: false },
  { href: "/consult", label: "Consult", disabled: true },
  { href: "/hire", label: "Hire", disabled: true },
  { href: "/contact", label: "Contact", disabled: false },
] as const;

export default function SiteNav() {
  const pathname = usePathname();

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
          <Link className="site-brand" href="/">
            Alejandro Vaz
          </Link>
        )}

        <div className="site-links">
          {pages.map(({ href, label, disabled }) => {
            const isCurrentPage =
              pathname === href || pathname.startsWith(`${href}/`);
            const isContact = href === "/contact";

            return disabled ? (
              <span
                key={href}
                className="site-link-disabled"
                aria-disabled="true"
              >
                {label}
              </span>
            ) : isCurrentPage ? (
              <span
                key={href}
                className={`site-link-current${isContact ? " site-link-contact" : ""}`}
                aria-current="page"
                aria-disabled="true"
              >
                {label}
              </span>
            ) : (
              <Link
                key={href}
                href={href}
                className={isContact ? "site-link-contact" : undefined}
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
