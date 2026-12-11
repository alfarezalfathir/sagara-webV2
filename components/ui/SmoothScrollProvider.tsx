"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;

      e.preventDefault();
      lenis.scrollTo(el, { duration: 1.2 });
    };

    const handleScrollTop = () => {
      lenis.scrollTo(0, { duration: 1.35 });
    };

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("sagara:scrollToTop", handleScrollTop);

    // Refresh ScrollTrigger after fonts & layout settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("sagara:scrollToTop", handleScrollTop);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll & recalculate GSAP ScrollTrigger whenever route changes
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) {
      lenisRef.current?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    }

    const routeTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash) {
        const target = document.querySelector<HTMLElement>(hash);
        if (target) {
          lenisRef.current?.scrollTo(target, { duration: 1.0 });
        }
      }
    }, 220);

    return () => window.clearTimeout(routeTimer);
  }, [pathname]);

  return <>{children}</>;
}
