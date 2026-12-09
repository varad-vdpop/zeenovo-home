import type { Metadata } from "next";
import HeroPlayground from "./HeroPlayground";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hero playground | ZeeNovo",
  description: "Internal page for reviewing a hero design for each group of pages.",
  robots: { index: false, follow: false },
};

export default function HeroPlaygroundPage() {
  return <HeroPlayground />;
}
