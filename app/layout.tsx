import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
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
  title: "Sagara Itenas — ROV Team | Institut Teknologi Nasional Bandung",
  description:
    "Tim Riset & Inovasi Wahana Bawah Air (ROV) Sagara Itenas — Institut Teknologi Nasional Bandung. Eksplorasi laut dalam, sistem kendali 6-DOF, dan rekayasa maritim.",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#040B14] font-sans text-[#E6F1F8] selection:bg-[#FF5A1F] selection:text-[#040B14]">
        {children}
      </body>
    </html>
  );
}
