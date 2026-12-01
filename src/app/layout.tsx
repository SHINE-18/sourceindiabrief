import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ImageProtectionGuard } from "@/components/blueprint/ImageProtectionGuard";
import { CookieBanner } from "@/components/features/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyRfqBar } from "@/components/layout/StickyRfqBar";
import { ToastViewport } from "@/components/ui/Toast";
import { siteConfig } from "@/content/site-config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.siteName} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.siteName}`,
  },
  description:
    "Sourcing and procurement partner connecting mining, construction, asphalt, concrete and industrial processing buyers with qualified Indian manufacturers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ink text-text antialiased selection:bg-accent selection:text-ink pb-16 md:pb-0">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ImageProtectionGuard />
        <Header />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />
        <StickyRfqBar />
        <CookieBanner />
        <ToastViewport />
      </body>
    </html>
  );
}
