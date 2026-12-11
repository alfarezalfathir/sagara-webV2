"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface OceanParticle {
  x: number;
  y: number;
  r: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  layer: 0 | 1 | 2;
}

interface GodRay {
  xRatio: number;
  topWidth: number;
  bottomWidth: number;
  driftSpeed: number;
  phase: number;
  alpha: number;
}

export function OceanScrollEnvironment() {
  const pathname = usePathname();
  const bgRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const turtleOneRef = useRef<HTMLDivElement>(null);
  const turtleTwoRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const galleryActiveRef = useRef(false);
  const rovActiveRef = useRef(false);

  // Re-bind section observers whenever route changes so canvas pauses during #gallery / mobile #rov-viewer
  useEffect(() => {
    galleryActiveRef.current = false;
    rovActiveRef.current = false;

    const galleryEl = document.getElementById("gallery");
    const rovEl = document.getElementById("rov-viewer");

    const galleryObserver = galleryEl
      ? new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (entry) galleryActiveRef.current = entry.isIntersecting;
          },
          { threshold: 0.15 }
        )
      : null;
    if (galleryEl && galleryObserver) galleryObserver.observe(galleryEl);

    const rovObserver = rovEl
      ? new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (entry) rovActiveRef.current = entry.isIntersecting;
          },
          { threshold: 0.2 }
        )
      : null;
    if (rovEl && rovObserver) rovObserver.observe(rovEl);

    return () => {
      galleryObserver?.disconnect();
      rovObserver?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          keyframes: [
            { backgroundColor: "#052138" },
            { backgroundColor: "#062B47" },
            { backgroundColor: "#051F38" },
            { backgroundColor: "#031426" },
            { backgroundColor: "#020A14" },
          ],
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      if (raysRef.current) {
        gsap.to(raysRef.current, {
          yPercent: -18,
          opacity: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      if (turtleOneRef.current) {
        gsap.fromTo(
          turtleOneRef.current,
          { x: "-10vw", y: "26vh" },
          {
            x: "105vw",
            y: "64vh",
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      if (turtleTwoRef.current) {
        gsap.fromTo(
          turtleTwoRef.current,
          { x: "105vw", y: "72vh" },
          {
            x: "-14vw",
            y: "34vh",
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "20% top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [pathname]);

  // Multi-layer 60fps Water Physics Canvas: swaying god-rays + caustic arcs + specular bubbles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isMobile = window.innerWidth < 768;
    let scale = isMobile ? 0.5 : 0.75;
    let width = (canvas.width = Math.round(window.innerWidth * scale));
    let height = (canvas.height = Math.round(window.innerHeight * scale));

    const handleResize = () => {
      isMobile = window.innerWidth < 768;
      scale = isMobile ? 0.5 : 0.75;
      width = canvas.width = Math.round(window.innerWidth * scale);
      height = canvas.height = Math.round(window.innerHeight * scale);
    };
    window.addEventListener("resize", handleResize);

    const count = isMobile ? 16 : 42;
    const particles: OceanParticle[] = Array.from({ length: count }, (_, idx) => {
      const layer = (idx % 3) as 0 | 1 | 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r:
          layer === 0
            ? 0.9 + Math.random() * 1.4
            : layer === 1
              ? 1.8 + Math.random() * 2.2
              : 3.0 + Math.random() * 2.8,
        speedY:
          layer === 0
            ? 0.16 + Math.random() * 0.25
            : layer === 1
              ? 0.35 + Math.random() * 0.5
              : 0.65 + Math.random() * 0.75,
        swayAmp: 0.25 + Math.random() * 0.65,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        opacity:
          layer === 0
            ? 0.14 + Math.random() * 0.18
            : layer === 1
              ? 0.22 + Math.random() * 0.26
              : 0.32 + Math.random() * 0.34,
        layer,
      };
    });

    const godRays: GodRay[] = [
      { xRatio: 0.18, topWidth: 90, bottomWidth: 260, driftSpeed: 0.007, phase: 0, alpha: 0.055 },
      { xRatio: 0.44, topWidth: 140, bottomWidth: 360, driftSpeed: 0.005, phase: 1.7, alpha: 0.075 },
      { xRatio: 0.72, topWidth: 110, bottomWidth: 300, driftSpeed: 0.006, phase: 3.1, alpha: 0.05 },
    ];

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let scrollProgress = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let rafId = 0;
    let tick = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = Math.max(-24, Math.min(24, scrollVelocity + delta * 0.12));

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.max(0, Math.min(1, currentY / maxScroll));
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = e.clientX * scale;
      pointerY = e.clientY * scale;
    };

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    window.addEventListener("scroll", handleScroll, { passive: true });
    if (finePointer) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    let frameParity = 0;
    const render = () => {
      const paused =
        document.hidden ||
        galleryActiveRef.current ||
        (isMobile && rovActiveRef.current);
      if (!paused) {
        frameParity += 1;
        if (!isMobile || frameParity % 2 === 1) {
          const step = isMobile ? 1.85 : 1;
          tick += step;
          scrollVelocity *= 0.92;
          ctx.clearRect(0, 0, width, height);

        // 1. Dynamic Swaying Volumetric Sunlight Shafts (fade softly toward trench)
        const rayDepthFactor = Math.max(0.18, 1 - scrollProgress * 0.82);
        for (let r = 0; r < godRays.length; r += 1) {
          const ray = godRays[r];
          const sway = Math.sin(tick * ray.driftSpeed + ray.phase) * 45;
          const topX = width * ray.xRatio + sway * 0.4;
          const botX = topX + sway * 1.4 - 60;

          const grad = ctx.createLinearGradient(topX, 0, botX, height * 0.95);
          grad.addColorStop(
            0,
            `rgba(94, 211, 213, ${(ray.alpha * rayDepthFactor).toFixed(3)})`
          );
          grad.addColorStop(
            0.55,
            `rgba(124, 175, 223, ${(ray.alpha * 0.45 * rayDepthFactor).toFixed(3)})`
          );
          grad.addColorStop(1, "rgba(3, 12, 22, 0)");

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(topX - ray.topWidth * 0.5, 0);
          ctx.lineTo(topX + ray.topWidth * 0.5, 0);
          ctx.lineTo(botX + ray.bottomWidth * 0.5, height * 0.95);
          ctx.lineTo(botX - ray.bottomWidth * 0.5, height * 0.95);
          ctx.closePath();
          ctx.fill();
        }

        // 2. Subtle Animated Caustic Shimmer Arcs near Upper Column
        if (rayDepthFactor > 0.25) {
          ctx.strokeStyle = `rgba(94, 211, 213, ${(0.085 * rayDepthFactor).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          for (let c = 0; c < 3; c += 1) {
            const yBase = 80 + c * 65 + Math.sin(tick * 0.014 + c) * 12;
            ctx.beginPath();
            ctx.moveTo(0, yBase);
            ctx.quadraticCurveTo(
              width * 0.33,
              yBase + Math.cos(tick * 0.018 + c) * 24,
              width * 0.66,
              yBase - Math.sin(tick * 0.016 + c) * 20
            );
            ctx.lineTo(width, yBase + Math.sin(tick * 0.012 + c) * 14);
            ctx.stroke();
          }
        }

        // 3. Multi-Depth Specular Bubbles & Marine Snow
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.y -= p.speedY + scrollVelocity * (0.14 + p.layer * 0.08);
          p.x += Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;

          // Gentle hydrodynamic wake away from cursor
          const dx = p.x - pointerX;
          const dy = p.y - pointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 11000) {
            const dist = Math.sqrt(distSq);
            const push = ((105 - dist) / 105) * 1.4;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }

          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          if (p.layer === 0) {
            ctx.fillStyle = `rgba(234, 244, 248, ${p.opacity})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = `rgba(94, 211, 213, ${p.opacity})`;
            ctx.lineWidth = p.layer === 2 ? 1.25 : 0.9;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.stroke();

            // Specular highlight dot on near bubbles
            if (p.layer === 2) {
              ctx.fillStyle = `rgba(234, 244, 248, ${(p.opacity * 1.15).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.24, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      if (finePointer) {
        window.removeEventListener("pointermove", handlePointerMove);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Scroll-driven Sagara Depth Background */}
      <div
        ref={bgRef}
        style={{ backgroundColor: "#052138" }}
        className="absolute inset-0"
      />

      {/* Deep-Sea Rays Background SVG */}
      <div
        ref={raysRef}
        className="absolute -inset-x-4 -top-8 h-[120vh] opacity-45"
        style={{ willChange: "transform, opacity" }}
      >
        <Image
          src="/images/deep-sea-rays.jpg"
          alt=""
          fill
          unoptimized
          loading="eager"
          sizes="100vw"
          className="object-cover object-top opacity-60"
        />
      </div>

      {/* Subtle Underwater Contrast Scrim so foreground typography stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020C18]/65 via-[#031426]/25 to-[#020A14]/70" />

      {/* Ambient Sea-Turtle Silhouettes Gliding on Scroll */}
      <div
        ref={turtleOneRef}
        className="absolute left-0 top-0 opacity-[0.1]"
        style={{ willChange: "transform" }}
      >
        <svg
          viewBox="0 0 64 64"
          className="h-28 w-28 rotate-[72deg] text-[#5ED3D5]"
          fill="currentColor"
        >
          <path d="M32 6L37 13L32 19L27 13Z" />
          <path d="M32 19C43 19 52 25 57 34L44 35L32 19Z" />
          <path d="M32 19C21 19 12 25 7 34L20 35L32 19Z" />
          <path d="M32 18L44 35L32 54L20 35Z" />
        </svg>
      </div>

      <div
        ref={turtleTwoRef}
        className="absolute left-0 top-0 opacity-[0.08]"
        style={{ willChange: "transform" }}
      >
        <svg
          viewBox="0 0 64 64"
          className="h-20 w-20 -rotate-[108deg] text-[#7CAFDF]"
          fill="currentColor"
        >
          <path d="M32 6L37 13L32 19L27 13Z" />
          <path d="M32 19C43 19 52 25 57 34L44 35L32 19Z" />
          <path d="M32 19C21 19 12 25 7 34L20 35L32 19Z" />
          <path d="M32 18L44 35L32 54L20 35Z" />
        </svg>
      </div>

      {/* 60fps Volumetric Rays, Caustics & Specular Bubbles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
