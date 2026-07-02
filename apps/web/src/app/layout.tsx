import type { Metadata } from "next";
import { Inter, Manrope, Playfair_Display, Geist_Mono } from "next/font/google";

import "../index.css";
import Providers from "@/components/providers";

/**
 * Typography System for Kathavachak OS:
 * - Inter: Dashboard & Admin UI
 * - Manrope: Marketing & Client Landing Pages
 * - Playfair Display: Hero Headlines & Editorial Sections
 * - Geist Mono: Code / JSON / Developer Views
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Kathavachak — We Tell Stories. You Leave Legacy.",
    template: "%s | Kathavachak",
  },
  description:
    "Kathavachak is a premium storytelling and personal branding company that helps creators, founders, and professionals transform their experiences into compelling stories.",
  keywords: ["storytelling", "personal branding", "founder brand", "content strategy", "LinkedIn"],
  authors: [{ name: "Kathavachak" }],
  creator: "Kathavachak",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001"
  ),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kathavachak",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${manrope.variable} ${playfair.variable} ${geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
