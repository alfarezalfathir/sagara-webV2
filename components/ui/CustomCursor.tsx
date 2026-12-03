"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const turtleRef = useRef<SVGSVGElement>(null);
  const prevXRef = useRef(0);
  const prevYRef = useRef(0);

  const [cursorLabel, setCursorLabel] = useState<string>("");
  const [isInteractive, setIsInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    document.body.classList.add("custom-cursor-active");

    const handleMove = (e: PointerEvent) => {
      const node = cursorRef.current;
      if (node) {
        // Direct DOM transform update: zero spring lag, instant 1:1 tracking
        node.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const dx = e.clientX - prevXRef.current;
      const dy = e.clientY - prevYRef.current;
      prevXRef.current = e.clientX;
      prevYRef.current = e.clientY;

      if (turtleRef.current && (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5)) {
        const tilt = Math.max(-28, Math.min(28, dx * 1.4 - dy * 0.4));
        turtleRef.current.style.transform = `rotate(${tilt.toFixed(1)}deg)`;
      }

      setVisible(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest<HTMLElement>(
        "a, button, [role='button'], input, textarea, select"
      );

      setCursorLabel(tagged?.getAttribute("data-cursor") ?? "");
      setIsInteractive(Boolean(tagged || interactive));
    };

    const handleLeave = () => {
      setVisible(false);
      setCursorLabel("");
      setIsInteractive(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{ transform: "translate3d(-100px, -100px, 0)" }}
      className={`pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="relative -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
        {/* Minimalist Geometric Sea-Turtle Silhouette */}
        <svg
          ref={turtleRef}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-7 w-7 transition-[color,filter,scale] duration-150 ${
            isInteractive
              ? "scale-110 text-[#FF5A1F] drop-shadow-[0_0_10px_rgba(255,90,31,0.65)]"
              : "scale-100 text-[#5ED3D5] drop-shadow-[0_0_8px_rgba(94,211,213,0.55)]"
          }`}
        >
          {/* Head */}
          <path
            d="M32 6L37 13L32 19L27 13Z"
            fill="currentColor"
          />
          {/* Front Flippers */}
          <path
            d="M32 19C43 19 52 25 57 34L44 35L32 19Z"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <path
            d="M32 19C21 19 12 25 7 34L20 35L32 19Z"
            fill="currentColor"
            fillOpacity="0.9"
          />
          {/* Geometric Carapace */}
          <path
            d="M32 18L44 35L32 54L20 35Z"
            fill="currentColor"
          />
          {/* Rear Flippers */}
          <path
            d="M41 40L51 49C44 52 38 49 32 45"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23 40L13 49C20 52 26 49 32 45"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Inner Core Dot */}
          <circle cx="32" cy="35" r="3" fill="#030C16" />
        </svg>

        {/* Instant Context Pill */}
        {cursorLabel && (
          <span className="whitespace-nowrap rounded-full bg-[#FF5A1F] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#030C16] shadow-[0_4px_16px_rgba(255,90,31,0.45)]">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
