import type { Metadata } from "next";
import localFont from "next/font/local";
import { ImageProtectionGuard } from "@/components/blueprint/ImageProtectionGuard";
import { AnalyticsProvider } from "@/components/features/AnalyticsProvider";
import { CookieBanner } from "@/components/features/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ToastViewport } from "@/components/ui/Toast";
import { siteConfig } from "@/content/site-config";
import "./globals.css";
import "@/styles/site-shell.css";

const instrumentSans = localFont({
  src: "./fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument-sans",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  icons: { icon: "/images/brand-mark.png" },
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
    <html lang="en" className={`${instrumentSans.variable} h-full`}>
      <body className="surface-paper min-h-full flex flex-col bg-paper text-paper-ink antialiased selection:bg-accent selection:text-ink">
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
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim() && <CookieBanner />}
        <ToastViewport />
      </body>
    </html>
  );
}
