export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  year: string;
  role: string;
  scope: string;
  logoType: "svg" | "rentimo-crop";
  logoSrc: string;
  visualType: "single" | "heckerpeople-layered" | "fan-stack" | "video";
  imageSrc: string;
  imageBgSrc?: string;
  videoSrc?: string;
  fanImages?: [string, string, string];
  fanBackdropSrc?: string;
  minHeightClass: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "handynaija",
    name: "HandyNaija",
    tagline: "Turning informal artisan hiring into a trusted escrow workflow",
    description:
      "Hiring home technicians in Lagos relies on unverified referrals and risky cash deposits. I designed the dual-sided mobile apps, brand identity, and marketing site—introducing structured job scoping, upfront verification badges, and a 3-state escrow system that protects both homeowners and artisans.",
    year: "2026",
    role: "Lead Product Designer",
    scope: "Product Design, Brand Identity, Prototyping",
    logoType: "svg",
    logoSrc: "/assets/handyNaija%20Logo.png",
    visualType: "video",
    imageSrc: "/assets/project-handynaija.jpg",
    videoSrc: "/videos/handynaija-card.mp4",
    minHeightClass: "lg:h-[433px]",
  },
  {
    slug: "heckerpeople",
    name: "HeckerPeople",
    tagline: "Streamlining HR operations at scale",
    description:
      "Growing teams often struggle with fragmented onboarding, leave tracking, and performance reviews spread across disconnected tools. At Heckerbella, I designed core employee and administrative workflows for HeckerPeople—turning complex human resource operations into a clear, self-serve system built for everyday speed.",
    year: "2025",
    role: "Product Designer",
    scope: "Enterprise UX, Design Systems, Prototyping",
    logoType: "svg",
    logoSrc: "/assets/Heckerpeople%20Logo.png",
    visualType: "video",
    imageSrc: "/assets/project-heckerpeople-fg.jpg",
    videoSrc: "/videos/heckerpeople-card.mp4",
    minHeightClass: "lg:h-[433px]",
  },
  {
    slug: "rentimo",
    name: "Rentimo",
    tagline: "Simplifying property management and tenant workflows",
    description:
      "Managing residential properties often breaks down across scattered receipts, unverified listings, and delayed maintenance requests. I designed Rentimo’s end-to-end mobile experience—connecting landlords, property managers, and tenants through structured listing discovery, transparent rent tracking, and streamlined digital lease management.",
    year: "2026",
    role: "Product Designer",
    scope: "UI/UX Design, User Flows, Prototyping",
    logoType: "rentimo-crop",
    logoSrc: "/assets/logo-rentimo.png",
    visualType: "fan-stack",
    imageSrc: "/assets/project-rentimo.jpg",
    fanBackdropSrc: "/assets/project-rentimo.jpg",
    fanImages: [
      "/assets/cards/rentimo-1.jpg",
      "/assets/cards/rentimo-2.jpg",
      "/assets/cards/rentimo-3.jpg",
    ],
    minHeightClass: "lg:h-[457px]",
  },
];
