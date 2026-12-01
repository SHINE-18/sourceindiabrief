import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ImageProtectionGuard } from "@/components/blueprint/ImageProtectionGuard";
import { AnalyticsProvider } from "@/components/features/AnalyticsProvider";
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
    default: "SourceInIndia | Engineered Components Sourced from India",
    template: `%s | ${siteConfig.siteName}`,
  },
  description:
    "Sourcing and procurement partner connecting industrial buyers with qualified Indian manufacturers from drawing to dock.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.siteName,
    title: "SourceInIndia | Engineered Components Sourced from India",
    description:
      "Sourcing and procurement partner connecting industrial buyers with qualified Indian manufacturers from drawing to dock.",
    url: siteConfig.domain,
  },
  twitter: {
    card: "summary_large_image",
    title: "SourceInIndia | Engineered Components Sourced from India",
    description:
      "Sourcing and procurement partner connecting industrial buyers with qualified Indian manufacturers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.siteName,
    url: siteConfig.domain,
    description: siteConfig.tagline,
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    ...(siteConfig.social.linkedin ? { sameAs: [siteConfig.social.linkedin] } : {}),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ink text-text antialiased selection:bg-accent selection:text-ink pb-16 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ImageProtectionGuard />
        <AnalyticsProvider />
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
