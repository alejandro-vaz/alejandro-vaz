import Link from "next/link";

const pages = [
    { href: null, label: "Learn" },
    { href: "/maintain", label: "Maintain" },
    { href: null, label: "Migrate" },
    { href: null, label: "Consult" },
    { href: "/hire", label: "Hire" },
    { href: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
    return (
        <header className="site-header">
            <nav className="site-nav" aria-label="Main navigation">
                <Link className="site-brand" href="/">
                    Alejandro Vaz
                </Link>
                <div className="site-links">
                    {pages.map(({ href, label }) =>
                        href === null ? (
                            <span key={label} className="site-link-disabled" aria-disabled="true">
                                {label}
                            </span>
                        ) : (
                            <Link
                                key={label}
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
