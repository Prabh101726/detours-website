import { TRIAL_DAYS } from "@/lib/trial";
import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import WebVitalsReporter from "@/components/WebVitalsReporter";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bigshoulders",
  weight: ["600", "700", "800", "900"],
  preload: true,
  adjustFontFallback: true,
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700"],
  preload: true,
  adjustFontFallback: true,
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  preload: true,
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://detours-app.com";

export const viewport: Viewport = {
  themeColor: "#fcfbf9",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Detours — Fleet Management for Growing Ontario Fleets",
    template: "%s | Detours",
  },
  description:
    "Dispatch, POD, fuel logs, driver payroll, and HST invoices. Built for growing Ontario trucking fleets.",
  applicationName: "Detours",
  keywords: [
    "fleet management",
    "trucking software",
    "Ontario trucking",
    "dispatch software",
    "proof of delivery",
    "HST invoicing",
    "driver payroll",
    "MTO compliance",
  ],
  authors: [{ name: "Detours" }],
  creator: "Detours",
  openGraph: {
    type: "website",
    siteName: "Detours",
    title: "Detours — Fleet Management for Growing Ontario Fleets",
    description:
      "Dispatch, POD, fuel logs, driver payroll, and HST invoices. Built for growing Ontario trucking fleets.",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Detours — Fleet Management for Growing Ontario Fleets",
    description:
      "Dispatch, POD, fuel logs, driver payroll, and HST invoices. Built for growing Ontario trucking fleets.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "business",
};

const ORG_ID = `${SITE_URL}/#organization`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Detours Fleet Ops",
      legalName: "SRV Freight Inc.",
      url: SITE_URL,
      email: "contact@detours-app.com",
      areaServed: { "@type": "AdministrativeArea", name: "Ontario, Canada" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "contact@detours-app.com",
        url: `${SITE_URL}/contact`,
        areaServed: "CA-ON",
        availableLanguage: "en",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Detours",
      url: SITE_URL,
      inLanguage: "en-CA",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Detours",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      description:
        "Fleet management for growing Ontario trucking fleets. Dispatch, POD, fuel logs, driver payroll, and HST invoicing in one app.",
      url: SITE_URL,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "CAD",
        description: `${TRIAL_DAYS}-day free trial. No credit card required.`,
      },
      areaServed: { "@type": "AdministrativeArea", name: "Ontario, Canada" },
      publisher: { "@id": ORG_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-CA"
      className={`${bigShoulders.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#fcfbf9] text-text-primary antialiased">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-text-primary focus:shadow-lg"
        >
          Skip to content
        </a>
        <Navbar />
        <div className="overflow-x-clip">
          <main id="main" className="relative z-10">
            {children}
          </main>
          <Footer />
        </div>
        <Analytics mode="production" />
        <SpeedInsights />
        <WebVitalsReporter />
      </body>
    </html>
  );
}
