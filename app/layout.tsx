import type { Metadata } from "next";
import {
  Syne,
  Anton,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const anton = Anton({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["400"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Sagara Itenas — Tim ROV Institut Teknologi Nasional Bandung",
  description:
    "Menjelajah Kedalaman, Membangun Masa Depan. Tim Riset & Rekayasa Remotely Operated Vehicle (ROV) Institut Teknologi Nasional Bandung.",
  keywords: [
    "Sagara Itenas",
    "ROV",
    "Remotely Operated Vehicle",
    "Itenas Bandung",
    "Underwater Robotics",
    "Marine Engineering",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${syne.variable} ${anton.variable} ${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#030C16] font-sans text-[#EAF4F8] selection:bg-[#FF5A1F] selection:text-[#030C16]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
