import Link from "next/link";

const pages = [
  { href: "/learn", label: "Learn", disabled: true },
  { href: "/maintain", label: "Maintain", disabled: false },
  { href: "/migrate", label: "Migrate", disabled: false },
  { href: "/consult", label: "Consult", disabled: true },
  { href: "/hire", label: "Hire", disabled: true },
  { href: "/contact", label: "Contact", disabled: false },
] as const;

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-brand" href="/">
          Alejandro Vaz
        </Link>

        <div className="site-links">
          {pages.map(({ href, label, disabled }) =>
            disabled ? (
              <span key={href} className="site-link-disabled" aria-disabled="true">
                {label}
              </span>
            ) : (
              <Link
                key={href}
                href={href}
                className={href === "/contact" ? "site-link-contact" : undefined}
              >
                {label}
              </Link>
            ),
          )}
        </div>
      </nav>
    </header>
  );
}
