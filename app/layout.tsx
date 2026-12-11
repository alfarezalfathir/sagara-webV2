import type { Metadata } from "next";
import {
  Space_Grotesk,
  Anton,
  Newsreader,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Sagara Itenas — ROV Team Institut Teknologi Nasional Bandung",
  description:
    "Exploring the Depths, Building the Future. Underwater Robotics & Remotely Operated Vehicle (ROV) Research Team at Institut Teknologi Nasional Bandung.",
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
      lang="en"
      className={`${spaceGrotesk.variable} ${anton.variable} ${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#030C16] font-sans text-[#EAF4F8] selection:bg-[#FF5A1F] selection:text-[#030C16]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
