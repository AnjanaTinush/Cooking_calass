
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloatingButton } from "@/components/home/WhatsAppFloatingButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScrollMotion } from "@/components/ui/ScrollMotion";
import { siteDescription, siteName, siteUrl } from "@/data/site";
import { localBusiness, socialMetadata } from "@/lib/seo";

import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  adjustFontFallback: "Arial",
});

// Google Tag Manager Container ID
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  ...socialMetadata(siteName, siteDescription, "/"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-full flex-col font-sans"
        suppressHydrationWarning
      >
        <JsonLd data={localBusiness} />
        <Header />
        <ScrollMotion />

        <main className="flex-1">{children}</main>

        <Footer />

        <WhatsAppFloatingButton />

        {/* Google Tag Manager */}
        {GTM_ID && (
          <>
            <Script id="gtm-init" strategy="afterInteractive">
              {"window.dataLayer = window.dataLayer || []; window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});"}
            </Script>
            <Script
              id="gtm-script"
              src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`}
              strategy="lazyOnload"
            />
          </>
        )}
        {!GTM_ID && GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  );
}
