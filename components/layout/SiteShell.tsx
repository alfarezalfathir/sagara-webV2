"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { OceanScrollEnvironment } from "@/components/ui/OceanScrollEnvironment";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { DepthMeter } from "./DepthMeter";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { PageTransition } from "./PageTransition";
import { Preloader } from "./Preloader";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const isAdminRoute = pathname?.startsWith("/admin");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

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

        <main className="relative z-10">
          <PageTransition>{children}</PageTransition>
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
