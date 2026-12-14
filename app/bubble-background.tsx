"use client";

import { useEffect, useRef } from "react";

export default function BubbleBackground() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!layer || reduceMotion.matches) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollY = window.scrollY;

    function scheduleLayerUpdate() {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        layer?.style.setProperty("--cursor-x-near", `${pointerX}px`);
        layer?.style.setProperty("--cursor-y-near", `${pointerY}px`);
        layer?.style.setProperty("--cursor-x-mid", `${pointerX * 0.55}px`);
        layer?.style.setProperty("--cursor-y-mid", `${pointerY * 0.55}px`);
        layer?.style.setProperty("--cursor-x-far", `${pointerX * 0.3}px`);
        layer?.style.setProperty("--cursor-y-far", `${pointerY * 0.3}px`);
        layer?.style.setProperty("--scroll-y-near", `${Math.max(-180, scrollY * -0.14)}px`);
        layer?.style.setProperty("--scroll-y-mid", `${Math.max(-110, scrollY * -0.08)}px`);
        layer?.style.setProperty("--scroll-y-far", `${Math.max(-55, scrollY * -0.04)}px`);
        frame = 0;
      });
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;

      pointerX = ((event.clientX / window.innerWidth) - 0.5) * 60;
      pointerY = ((event.clientY / window.innerHeight) - 0.5) * 50;

      scheduleLayerUpdate();
    }

    function handleScroll() {
      scrollY = window.scrollY;
      scheduleLayerUpdate();
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="ambient-bubbles" aria-hidden="true" ref={layerRef}>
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
  );
}
