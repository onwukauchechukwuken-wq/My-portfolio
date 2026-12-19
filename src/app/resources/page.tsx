import type { Metadata } from "next";
import ResourcesClient from "@/components/ResourcesClient";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Tools, AI-native workflows, books, and references that shape how I design and build products.",
  openGraph: {
    title: "Resources — Uchechukwu Onwuka",
    description:
      "Tools, AI-native workflows, books, and references that shape how I design and build products.",
    url: "https://ucheonwuka.site/resources",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Resources — Uchechukwu Onwuka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resources — Uchechukwu Onwuka",
    description:
      "Tools, AI-native workflows, books, and references that shape how I design and build products.",
    images: ["/opengraph-image.png"],
  },
};

export default function ResourcesPage() {
  return (
    <div className="w-full pt-[56px] md:pt-[80px] pb-[84px]">
      <div className="w-full max-w-[1076px] mx-auto px-6 md:px-10 flex flex-col">
        <ResourcesClient />
      </div>
    </div>
  );
}
