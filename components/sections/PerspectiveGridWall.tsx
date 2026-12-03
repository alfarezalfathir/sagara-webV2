"use client";

import { useEffect, useRef } from "react";

interface PhysicsBadge {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  angle: number;
  vAngle: number;
  kind: "turtle" | "orange" | "sonar";
  label: string;
}

const BADGE_LABELS = [
  "100M",
  "6-DOF",
  "MK-II",
  "ITENAS",
  "ROV",
  "SONAR",
  "PID",
  "SAGARA",
];

export function PerspectiveGridWall() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);
    let isVisible = false;

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    const badgeCount = width < 768 ? 10 : 16;
    const badges: PhysicsBadge[] = Array.from({ length: badgeCount }, (_, i) => {
      const kinds: Array<PhysicsBadge["kind"]> = ["turtle", "orange", "sonar"];
      const r = width < 768 ? 22 + (i % 3) * 4 : 28 + (i % 3) * 6;
      return {
        x: 60 + ((i * 97) % Math.max(120, width - 120)),
        y: 30 + (i % 4) * 55,
        vx: (i % 2 === 0 ? 1 : -1) * (0.6 + (i % 3) * 0.4),
        vy: 0,
        r,
        angle: (i * 0.5) % (Math.PI * 2),
        vAngle: (i % 2 === 0 ? 1 : -1) * 0.015,
        kind: kinds[i % 3],
        label: BADGE_LABELS[i % BADGE_LABELS.length],
      };
    });

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      for (const b of badges) {
        const dx = b.x - px;
        const dy = b.y - py;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < b.r + 58) {
          const force = ((b.r + 58 - dist) / (b.r + 58)) * 2.2;
          b.vx += (dx / dist) * force;
          b.vy += (dy / dist) * force - 0.8;
        }
      }
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      for (const b of badges) {
        const dx = b.x - px;
        const dy = b.y - py;
        const dist = Math.hypot(dx, dy);
        if (dist < 180) {
          b.vy -= 8.5;
          b.vx += (dx / Math.max(20, dist)) * 4.5;
        }
      }
    };

    canvas.addEventListener("pointermove", handlePointerMove, { passive: true });
    canvas.addEventListener("click", handleClick);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const drawTurtleMark = (radius: number, stroke: string) => {
      const s = radius * 0.52;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      // Diamond carapace
      ctx.moveTo(0, -s * 0.9);
      ctx.lineTo(s * 0.68, 0);
      ctx.lineTo(0, s * 0.9);
      ctx.lineTo(-s * 0.68, 0);
      ctx.closePath();
      // Flippers
      ctx.moveTo(-s * 0.5, -s * 0.35);
      ctx.lineTo(-s * 1.05, -s * 0.05);
      ctx.moveTo(s * 0.5, -s * 0.35);
      ctx.lineTo(s * 1.05, -s * 0.05);
      ctx.stroke();
    };

    let rafId = 0;
    const step = () => {
      if (isVisible && !document.hidden) {
        ctx.clearRect(0, 0, width, height);

        // Physics integration
        for (let i = 0; i < badges.length; i += 1) {
          const b = badges[i];
          b.vy += 0.28; // gravity
          b.vx *= 0.992;
          b.vy *= 0.995;
          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.vx * 0.028 + b.vAngle;

          // Wall & floor bounce
          if (b.x - b.r < 8) {
            b.x = 8 + b.r;
            b.vx = Math.abs(b.vx) * 0.78;
          } else if (b.x + b.r > width - 8) {
            b.x = width - 8 - b.r;
            b.vx = -Math.abs(b.vx) * 0.78;
          }

          if (b.y + b.r > height - 6) {
            b.y = height - 6 - b.r;
            b.vy = -Math.abs(b.vy) * 0.62;
            if (Math.abs(b.vy) < 0.45) b.vy = 0;
          } else if (b.y - b.r < 6) {
            b.y = 6 + b.r;
            b.vy = Math.abs(b.vy) * 0.7;
          }
        }

        // Circle-to-circle collisions
        for (let i = 0; i < badges.length; i += 1) {
          for (let j = i + 1; j < badges.length; j += 1) {
            const a = badges[i];
            const b = badges[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);
            const minDist = a.r + b.r + 2;
            if (dist > 0.01 && dist < minDist) {
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) * 0.5;
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;

              const dvx = a.vx - b.vx;
              const dvy = a.vy - b.vy;
              const dot = dvx * nx + dvy * ny;
              if (dot > 0) {
                const impulse = dot * 0.72;
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
                b.vx += impulse * nx;
                b.vy += impulse * ny;
              }
            }
          }
        }

        // Draw badges
        for (const b of badges) {
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.angle);

          ctx.beginPath();
          ctx.arc(0, 0, b.r, 0, Math.PI * 2);

          if (b.kind === "orange") {
            ctx.fillStyle = "#FF5A1F";
            ctx.fill();
            ctx.strokeStyle = "#030C16";
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = "#030C16";
            ctx.font = "700 10px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(b.label, 0, 0);
          } else if (b.kind === "turtle") {
            ctx.fillStyle = "#084E81";
            ctx.fill();
            ctx.strokeStyle = "#5ED3D5";
            ctx.lineWidth = 2;
            ctx.stroke();
            drawTurtleMark(b.r, "#5ED3D5");
          } else {
            ctx.fillStyle = "#329290";
            ctx.fill();
            ctx.strokeStyle = "#EAF4F8";
            ctx.lineWidth = 1.8;
            ctx.stroke();

            ctx.fillStyle = "#EAF4F8";
            ctx.font = "700 10px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(b.label, 0, 0);
          }

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden border-t border-[#5ED3D5]/30 bg-[#084E81] text-[#EAF4F8]"
    >
      {/* Perspective Architectural Brick & Hatch Corridor (Sagara Palette) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5ED3D5]">
          <span>05 · ABYSSAL ARCHIVE CORRIDOR (85M)</span>
          <span className="text-[#EAF4F8]/80">
            GERAKKAN KURSOR / KLIK LENCANA DI BAWAH
          </span>
        </div>

        {/* 3-Tier Perspective Wall Grid */}
        <div className="grid border-2 border-[#020B15] bg-[#329290]">
          {/* Row 1: Dates / Milestones */}
          <div className="grid grid-cols-4 border-b-2 border-[#020B15]">
            <div className="border-r-2 border-[#020B15] bg-[#084E81]/65 p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7CAFDF]">
              2023 · BARUNA
            </div>
            <div className="col-span-2 grid grid-cols-2 border-r-2 border-[#020B15]">
              <div className="border-r-2 border-[#020B15] p-4 text-center font-serif text-lg italic text-[#EAF4F8] sm:text-xl">
                October 2024
              </div>
              <div className="p-4 text-center font-serif text-lg italic text-[#EAF4F8] sm:text-xl">
                November 2025
              </div>
            </div>
            <div className="bg-[#084E81]/65 p-4 text-right font-mono text-[10px] uppercase tracking-[0.16em] text-[#5ED3D5]">
              2026 · MK-II
            </div>
          </div>

          {/* Row 2: Highlight Plaque + Diagonal Hatch Cell */}
          <div className="grid grid-cols-12 border-b-2 border-[#020B15]">
            <div className="hidden border-r-2 border-[#020B15] bg-[#084E81]/45 sm:col-span-2 sm:block" />
            <div
              className="col-span-6 border-r-2 border-[#020B15] p-5 sm:col-span-4"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, rgba(2,11,21,0.22), rgba(2,11,21,0.22) 6px, transparent 6px, transparent 14px)",
              }}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5ED3D5]">
                ITENAS BANDUNG
              </div>
              <div className="mt-2 font-display text-lg font-bold text-[#EAF4F8] sm:text-xl">
                6-DOF Vectored Thruster Lab
              </div>
            </div>
            <div className="col-span-6 border-r-2 border-[#020B15] bg-[#3B7DB0]/55 p-5 sm:col-span-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAF4F8]/80">
                PRESSURE RATING
              </div>
              <div className="mt-2 font-display text-lg font-bold text-[#EAF4F8] sm:text-xl">
                100M Deep-Sea Observation ROV
              </div>
            </div>
            <div className="hidden bg-[#084E81]/45 sm:col-span-2 sm:block" />
          </div>

          {/* Row 3: Wide Center Plaque */}
          <div className="grid grid-cols-12">
            <div className="hidden border-r-2 border-[#020B15] bg-[#084E81]/75 sm:col-span-2 sm:block" />
            <div className="col-span-6 border-r-2 border-[#020B15] bg-[#084E81]/35 p-6 text-center sm:col-span-4">
              <div className="font-serif text-xl italic text-[#EAF4F8] sm:text-2xl">
                Kedalaman · Solidaritas
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                TIM ROBOTIKA BAWAH AIR
              </div>
            </div>
            <div
              className="col-span-6 border-r-2 border-[#020B15] p-6 text-center sm:col-span-4"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(2,11,21,0.22), rgba(2,11,21,0.22) 6px, transparent 6px, transparent 14px)",
              }}
            >
              <div className="font-serif text-xl italic text-[#EAF4F8] sm:text-2xl">
                Inovasi · Presisi
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5A1F]">
                TWIN PONTOON MK-II
              </div>
            </div>
            <div className="hidden bg-[#084E81]/75 sm:col-span-2 sm:block" />
          </div>
        </div>
      </div>

      {/* Interactive Physics Canvas Stage (Badges Bounce & Scatter on Cursor/Click) */}
      <canvas
        ref={canvasRef}
        data-cursor="BOUNCE"
        className="relative z-20 block h-[220px] w-full cursor-pointer sm:h-[260px]"
      />
    </div>
  );
}

