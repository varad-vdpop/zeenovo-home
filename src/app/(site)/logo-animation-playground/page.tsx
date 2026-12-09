import type { Metadata } from "next";
import LogoPlayground from "./LogoPlayground";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Logo animation playground | ZeeNovo",
  description: "Internal page for reviewing the ZeeNovo logo animations.",
  robots: { index: false, follow: false },
};

export default function LogoAnimationPlaygroundPage() {
  return <LogoPlayground />;
}
