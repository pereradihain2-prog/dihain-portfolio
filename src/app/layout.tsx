import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import { seo } from "@/content/site";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Self-hosted via next/font — no layout shift (DESIGN-SYSTEM.md).
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  // metadataBase activates once siteUrl is set in site.ts (after first deploy)
  ...(seo.siteUrl && { metadataBase: new URL(seo.siteUrl) }),
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {/* With JS disabled, animated elements must still be readable:
            undo Framer Motion's server-rendered hidden states. */}
        <noscript>
          <style>{`[style]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
