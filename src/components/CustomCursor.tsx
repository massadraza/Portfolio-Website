"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;
    setEnabled(true);

    function onMove(e: MouseEvent) {
      const dot = dotRef.current;
      if (!dot) return;
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }
    function onOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      dotRef.current?.classList.toggle("cursor-dot-hover", !!target.closest("a, button, input, select"));
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  if (!enabled) return null;
  return (
    <div ref={dotRef} className="cursor-dot" aria-hidden>
      <span className="cursor-dot-inner" />
    </div>
  );
}
