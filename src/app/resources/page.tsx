import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources — Uche Onwuka",
  description:
    "Curated design resources, templates, and systems notes by Uche Onwuka.",
};

export default function ResourcesPage() {
  return (
    <div className="w-full max-w-[760px] mx-auto px-6 pt-20 pb-8">
      <h1 className="font-editorial text-[36px] sm:text-[42px] leading-[1.2] text-[#0f172a] mb-6">
        Resources
      </h1>
      <p className="text-[17px] leading-[1.6] text-[#57534e]">
        Curated UI kits, design system templates, and product craft resources
        are on the way.
      </p>
    </div>
  );
}
