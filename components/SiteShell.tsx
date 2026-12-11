"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DepthMeter } from "./DepthMeter";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { CustomCursor } from "./ui/CustomCursor";
import { OceanScrollEnvironment } from "./ui/OceanScrollEnvironment";
import { SmoothScrollProvider } from "./ui/SmoothScrollProvider";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen text-[#EAF4F8]">
        <OceanScrollEnvironment />
        <Preloader />
        <CustomCursor />
        <Navbar />
        <DepthMeter />

        <main className="relative z-10">{children}</main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}

