"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

type TransitionPhase = "idle" | "exiting" | "entering";
type Navigate = (href: string) => void;
type PageNavigation = { navigate: Navigate; phase: TransitionPhase };

const PageNavigationContext = createContext<PageNavigation | null>(null);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const pendingPath = useRef<string | null>(null);
  const navigationTimer = useRef<number | null>(null);
  const firstRender = useRef(true);

  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    if (navigationTimer.current !== null) {
      window.clearTimeout(navigationTimer.current);
      navigationTimer.current = null;
    }

    pendingPath.current = null;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let enterFrame = 0;
    let settleFrame = 0;

    enterFrame = window.requestAnimationFrame(() => {
      setPhase(reduceMotion ? "idle" : "entering");
      if (!reduceMotion) {
        settleFrame = window.requestAnimationFrame(() => setPhase("idle"));
      }
    });

    return () => {
      window.cancelAnimationFrame(enterFrame);
      window.cancelAnimationFrame(settleFrame);
    };
  }, [pathname]);

  function navigate(href: string) {
    if (href === pathname) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }

    if (navigationTimer.current !== null) {
      window.clearTimeout(navigationTimer.current);
    }

    pendingPath.current = href;
    setPhase("exiting");
    navigationTimer.current = window.setTimeout(() => {
      navigationTimer.current = null;
      if (pendingPath.current === href) router.push(href);
    }, 70);
  }

  return (
    <PageNavigationContext.Provider value={{ navigate, phase }}>
      {children}
    </PageNavigationContext.Provider>
  );
}

export function PageTransitionContent({ children }: { children: ReactNode }) {
  const context = useContext(PageNavigationContext);
  if (!context) throw new Error("PageTransitionContent must be used inside PageTransitionProvider");

  return (
    <div className="page-transition-content" data-transition={context.phase}>
      {children}
    </div>
  );
}

export function usePageNavigation() {
  const context = useContext(PageNavigationContext);
  if (!context) throw new Error("usePageNavigation must be used inside PageTransitionProvider");
  return context.navigate;
}
