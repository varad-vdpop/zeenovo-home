import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeedbackWidget from "@/components/FeedbackWidget";
import { findSiteChrome } from "@/lib/cms";
import { menusOf } from "@/lib/navigation";
import { LOGO_INTRO_SCRIPT } from "@/lib/logo-motion/intro";
import "./globals.css";
import "./homepage-fidelity.css";
import "./cta-interactions.css";

const jakarta = localFont({
  src: [
    { path: "../../../public/fonts/plus-jakarta-sans-400.ttf", weight: "400" },
    { path: "../../../public/fonts/plus-jakarta-sans-500.ttf", weight: "500" },
    { path: "../../../public/fonts/plus-jakarta-sans-600.ttf", weight: "600" },
    { path: "../../../public/fonts/plus-jakarta-sans-700.ttf", weight: "700" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const manrope = localFont({
  src: [
    { path: "../../../public/fonts/manrope-400.ttf", weight: "400" },
    { path: "../../../public/fonts/manrope-500.ttf", weight: "500" },
    { path: "../../../public/fonts/manrope-600.ttf", weight: "600" },
    { path: "../../../public/fonts/manrope-700.ttf", weight: "700" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const geistFooter = localFont({
  src: "../../../public/fonts/geist-medium.woff2",
  weight: "500",
  variable: "--font-geist-footer",
  display: "swap",
});

// Absolute base for share-image and canonical URLs. Set NEXT_PUBLIC_SITE_URL on review hosts.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zeenovo.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Share cards: the image comes from app/opengraph-image.png and app/twitter-image.png for every page.
  // Pages set their own title and description; these site-wide values only fill what pages leave out.
  openGraph: { siteName: "ZeeNovo", type: "website", locale: "en_CA" },
  twitter: { card: "summary_large_image" },
  title: "ZeeNovo | Clinical, compliance and booking software for Canadian pharmacies",
  description:
    "Guided clinical workflows, incident reporting, a booking website and patient self-service for Canadian pharmacies. One platform, one login.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { navigation, footer } = await findSiteChrome();
  const menus = menusOf(navigation);
  const links = { demo: navigation.demo, accounts: navigation.accounts };
  return (
    // suppressHydrationWarning: the <head> script may add data-logo-intro to <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOGO_INTRO_SCRIPT }} />
      </head>
      <body className={`${jakarta.variable} ${manrope.variable} ${geistFooter.variable}`}>
        <div className="site-shell">
          <Navbar menus={menus} links={links} />
          {children}
          <Footer menus={menus} links={links} content={footer} />
        </div>
        <FeedbackWidget />
      </body>
    </html>
  );
}
