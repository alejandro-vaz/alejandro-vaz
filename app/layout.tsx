import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Link from "next/link";
import NewsletterSignup from "./components/newsletter-signup";
import "./globals.css";

const pages = [
  { href: "/learn", label: "Learn", disabled: true },
  { href: "/maintain", label: "Maintain", disabled: false },
  { href: "/migrate", label: "Migrate", disabled: false },
  { href: "/consult", label: "Consult", disabled: true },
  { href: "/hire", label: "Hire", disabled: true },
  { href: "/contact", label: "Contact", disabled: false },
] as const;

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alejandro Vaz",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body>
        <div className="ambient-bubbles" aria-hidden="true">
          <span className="ambient-bubble ambient-bubble-one">
            <span className="ambient-bubble-visual" />
          </span>
          <span className="ambient-bubble ambient-bubble-two">
            <span className="ambient-bubble-visual" />
          </span>
          <span className="ambient-bubble ambient-bubble-three">
            <span className="ambient-bubble-visual" />
          </span>
          <span className="ambient-bubble ambient-bubble-four">
            <span className="ambient-bubble-visual" />
          </span>
        </div>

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
        {children}
        <NewsletterSignup />
      </body>
    </html>
  );
}
