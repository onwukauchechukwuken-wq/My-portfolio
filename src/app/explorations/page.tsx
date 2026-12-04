import type { Metadata } from "next";
import ExplorationsGallery from "@/components/ExplorationsGallery";

export const metadata: Metadata = {
  title: "Explorations — Uche Onwuka",
  description:
    "Design shots, UI experiments, and digital illustrations by Uche Onwuka.",
};

export default function ExplorationsPage() {
  return <ExplorationsGallery />;
}
