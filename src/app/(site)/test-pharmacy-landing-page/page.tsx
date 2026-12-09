import type { Metadata } from "next";
import localFont from "next/font/local";
import PharmacyLanding from "./PharmacyLanding";
import { chain } from "./data";

// Fonts match the live chain page: Plus Jakarta Sans for headings, Manrope for everything else.
const heading = localFont({
  src: [
    { path: "../../../../public/fonts/plus-jakarta-sans-500.ttf", weight: "500" },
    { path: "../../../../public/fonts/plus-jakarta-sans-600.ttf", weight: "600" },
  ],
  variable: "--pl-heading",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "../../../../public/fonts/manrope-400.ttf", weight: "400" },
    { path: "../../../../public/fonts/manrope-500.ttf", weight: "500" },
    { path: "../../../../public/fonts/manrope-600.ttf", weight: "600" },
    { path: "../../../../public/fonts/manrope-700.ttf", weight: "700" },
  ],
  variable: "--pl-body",
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${chain.name} | Book a pharmacy service`,
  description: `${chain.name} pharmacies across ${chain.province}. Book a service online at the one nearest you.`,
  robots: { index: false, follow: false },
};

export default function TestPharmacyLandingPage() {
  return <PharmacyLanding fontClassName={`${heading.variable} ${body.variable}`} />;
}
