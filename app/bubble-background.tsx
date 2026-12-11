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

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;

      pointerX = ((event.clientX / window.innerWidth) - 0.5) * 12;
      pointerY = ((event.clientY / window.innerHeight) - 0.5) * 10;

      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        layer?.style.setProperty("--cursor-x-near", `${pointerX}px`);
        layer?.style.setProperty("--cursor-y-near", `${pointerY}px`);
        layer?.style.setProperty("--cursor-x-mid", `${pointerX * 0.55}px`);
        layer?.style.setProperty("--cursor-y-mid", `${pointerY * 0.55}px`);
        layer?.style.setProperty("--cursor-x-far", `${pointerX * 0.3}px`);
        layer?.style.setProperty("--cursor-y-far", `${pointerY * 0.3}px`);
        frame = 0;
      });
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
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
