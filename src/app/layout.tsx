import type { Metadata, Viewport } from "next";
import { Sora, Manrope, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { QuoteProvider } from "@/components/quote/QuoteProvider";
import { InteractionTracking } from "@/components/analytics/InteractionTracking";
import { site } from "@/data/site";
import { localBusinessJsonLd } from "@/lib/structured-data";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["700", "800"],
});

const isPreviewDeployment =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Phazima Electrical Projects cc | Industrial & Commercial Electrical Contractor",
    template: "%s | Phazima Electrical Projects",
  },
  description:
    "Industrial and commercial electrical contractor in Springs, Gauteng. Installations, switchboard refurbishment, standby generators, backup and solar systems, verification and certification.",
  keywords: [
    "electrical contractor Springs",
    "electrical contractor East Rand",
    "industrial electrical contractor Gauteng",
    "standby generator installation Gauteng",
    "switchboard refurbishment",
    "certificate of compliance industrial",
    "LV cable jointing and termination",
    "load testing",
    "solar installation Gauteng",
    "backup power systems",
    "overhead line construction",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: site.url,
    siteName: site.name,
    title: "Phazima Electrical Projects cc | Industrial & Commercial Electrical Contractor",
    description:
      "Electrical installations, switchboards, standby power, backup systems and certification for industrial and commercial sites in Springs and greater Gauteng.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Phazima Electrical Projects cc",
    description:
      "Industrial and commercial electrical contracting in Springs, Gauteng. Registered with the ECA.",
  },
  robots: isPreviewDeployment
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
      },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0a1b3d",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-ZA"
      className={`${sora.variable} ${manrope.variable} ${playfair.variable}`}
    >
      <body className="min-h-svh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink-900 focus:shadow-lg"
        >
          Skip to content
        </a>
        <QuoteProvider>
          <InteractionTracking />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFab />
        </QuoteProvider>
        {process.env.NEXT_PUBLIC_VERCEL_ENV ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
      </body>
    </html>
  );
}
