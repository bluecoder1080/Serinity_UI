"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX - 14}px, ${ringY - 14}px)`;
      requestAnimationFrame(animateRing);
    };

    const onEnterLink = () => {
      dot.style.transform += " scale(2.5)";
      ring.classList.add("scale-150", "bg-emerald-400/10", "border-emerald-300");
    };
    const onLeaveLink = () => {
      ring.classList.remove("scale-150", "bg-emerald-400/10", "border-emerald-300");
    };

    document.addEventListener("mousemove", onMove);
    const links = document.querySelectorAll("a, button");
    links.forEach(el => {
      el.addEventListener("mouseenter", onEnterLink);
      el.addEventListener("mouseleave", onLeaveLink);
    });

    animateRing();

    return () => {
      document.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      {/* Glow dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.8)] z-[99998] pointer-events-none transition-transform duration-75"
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border border-emerald-400/50 z-[99997] pointer-events-none transition-[border-color,background-color] duration-200"
      />
    </>
  );
}
