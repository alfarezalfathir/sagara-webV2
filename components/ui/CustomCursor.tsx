"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const turtleRef = useRef<SVGSVGElement>(null);
  const prevXRef = useRef(0);
  const prevYRef = useRef(0);
  const lastTouchTimeRef = useRef(0);
  const lastLabelRef = useRef("");
  const lastInteractiveRef = useRef(false);

  const [cursorLabel, setCursorLabel] = useState<string>("");
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const hideCursor = () => {
      document.body.classList.remove("custom-cursor-active");
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0";
      }
      if (lastLabelRef.current !== "") {
        lastLabelRef.current = "";
        setCursorLabel("");
      }
      if (lastInteractiveRef.current) {
        lastInteractiveRef.current = false;
        setIsInteractive(false);
      }
    };

    const updateCursor = (
      clientX: number,
      clientY: number,
      target: EventTarget | null
    ) => {
      const node = cursorRef.current;
      if (!node) return;

      document.body.classList.add("custom-cursor-active");
      node.style.opacity = "1";
      node.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;

      const dx = clientX - prevXRef.current;
      const dy = clientY - prevYRef.current;
      prevXRef.current = clientX;
      prevYRef.current = clientY;

      if (turtleRef.current && (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5)) {
        const tilt = Math.max(-28, Math.min(28, dx * 1.4 - dy * 0.4));
        turtleRef.current.style.transform = `rotate(${tilt.toFixed(1)}deg)`;
      }

      const el = target instanceof Element ? target : null;
      const tagged = el?.closest<HTMLElement>("[data-cursor]");
      const interactive = el?.closest<HTMLElement>(
        "a, button, [role='button'], input, textarea, select"
      );

      const nextLabel = tagged?.getAttribute("data-cursor") ?? "";
      const nextInteractive = Boolean(tagged || interactive);

      if (nextLabel !== lastLabelRef.current) {
        lastLabelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }
      if (nextInteractive !== lastInteractiveRef.current) {
        lastInteractiveRef.current = nextInteractive;
        setIsInteractive(nextInteractive);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        lastTouchTimeRef.current = performance.now();
        hideCursor();
        return;
      }
      updateCursor(e.clientX, e.clientY, e.target);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (performance.now() - lastTouchTimeRef.current < 700) {
        return;
      }
      updateCursor(e.clientX, e.clientY, e.target);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        lastTouchTimeRef.current = performance.now();
        hideCursor();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        hideCursor();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{ transform: "translate3d(-100px, -100px, 0)", opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-150"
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
          <path d="M32 6L37 13L32 19L27 13Z" fill="currentColor" />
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
          <path d="M32 18L44 35L32 54L20 35Z" fill="currentColor" />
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
