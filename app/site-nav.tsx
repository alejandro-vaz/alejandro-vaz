"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => void;
};

type NavigationEvent = {
  preventDefault: () => void;
};

const pages = [
  { href: "/learn", label: "Learn" },
  { href: "/maintain", label: "Maintain" },
  { href: "/migrate", label: "Migrate" },
  { href: "/contact", label: "Contact" },
] as const;

export default function SiteNav() {
  const pathname = usePathname();
  const router = useRouter();
  const pendingNavigation = useRef<{ href: string; finish: () => void } | null>(null);

  useEffect(() => {
    if (pendingNavigation.current?.href === pathname) {
      pendingNavigation.current.finish();
    }
  }, [pathname]);

  function navigateWithTransition(event: NavigationEvent, href: string) {
    const transitionDocument = document as ViewTransitionDocument;

    if (
      !transitionDocument.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    event.preventDefault();
    pendingNavigation.current?.finish();

    let finishNavigation = () => {};
    const navigationReady = new Promise<void>((resolve) => {
      let timeoutId: number;
      finishNavigation = () => {
        window.clearTimeout(timeoutId);
        pendingNavigation.current = null;
        resolve();
      };

      timeoutId = window.setTimeout(finishNavigation, 900);
      pendingNavigation.current = { href, finish: finishNavigation };
    });

    transitionDocument.startViewTransition(() => {
      router.push(href);
      return navigationReady;
    });
  }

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
            onNavigate={(event) => navigateWithTransition(event, "/")}
          >
            Alejandro Vaz
          </Link>
        )}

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
              <Link
                key={href}
                href={href}
                onNavigate={(event) => navigateWithTransition(event, href)}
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
