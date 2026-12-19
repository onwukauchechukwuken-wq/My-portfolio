export interface DesignToolCard {
  id: string;
  name: string;
  note: string;
  href: string;
  previewImage: string;
  bgTint: string;
}

export interface AiStackDockItem {
  id: string;
  name: string;
  href: string;
  icon?: string;
  crop?: string | null;
  svgType?: "codex" | "vercel";
}

export interface InspirationBentoTool {
  id: string;
  name: string;
  note: string;
  href: string;
  previewImage?: string;
  tall?: boolean;
  darkBg?: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  coverImage?: string;
  fallbackBg: string;
  fallbackInk: string;
}

export interface ArticleVideoItem {
  id: string;
  title: string;
  summary: string;
  actionLabel: "Read" | "Watch";
  href: string;
}

// 1. Design & Prototyping — Rachel How Resource Cards style
export const DESIGN_PROTOTYPING_TOOLS: DesignToolCard[] = [
  {
    id: "figma",
    name: "Figma",
    note: "Where every design system, component library, and product screen starts—plus MCP into Next.js.",
    href: "https://www.figma.com",
    previewImage: "/assets/resources/previews/figma.jpg",
    bgTint: "#f2f0ec",
  },
  {
    id: "framer",
    name: "Framer",
    note: "Shipping fast, high-craft marketing websites and live interactive prototypes.",
    href: "https://www.framer.com",
    previewImage: "/assets/resources/previews/framer.png",
    bgTint: "#eef1f6",
  },
  {
    id: "figjam",
    name: "FigJam",
    note: "Mapping two-sided user flows, edge cases, and early workshop synthesis before hi-fi UI.",
    href: "https://www.figma.com/figjam/",
    previewImage: "/assets/resources/previews/figjam.png",
    bgTint: "#f4f0f6",
  },
];

// 2. AI-Native Stack — Rachel How "Favourite tools" macOS Dock using /about logos
export const AI_NATIVE_STACK: AiStackDockItem[] = [
  {
    id: "antigravity",
    name: "Google Antigravity",
    href: "https://antigravity.google",
    icon: "/assets/about/tool-antigravity.png",
    crop: "h-[124.14%] left-[-11.53%] top-[-12%] w-[123.55%]",
  },
  {
    id: "gemini",
    name: "Gemini",
    href: "https://gemini.google.com",
    icon: "/assets/about/tool-gemini.png",
    crop: "h-[123.48%] left-[-11.73%] top-[-11.46%] w-[122.69%]",
  },
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com",
    icon: "/assets/about/tool-github.png",
    crop: null,
  },
  {
    id: "google-flow",
    name: "Google Flow",
    href: "https://labs.google/fx/tools/flow",
    icon: "/assets/about/tool-google-flow.png",
    crop: "h-[123.99%] left-[-11.66%] top-[-11.55%] w-[123.41%]",
  },
  {
    id: "codex",
    name: "OpenAI Codex",
    href: "https://openai.com/codex/",
    svgType: "codex",
  },
  {
    id: "vercel",
    name: "Vercel",
    href: "https://vercel.com",
    svgType: "vercel",
  },
];

// 3. Other Tools (Inspiration & Pattern Research) — Rachel How "Tools" bento preview grid
export const OTHER_TOOLS: InspirationBentoTool[] = [
  {
    id: "mobbin",
    name: "Mobbin",
    note: "Go-to reference for real-world mobile UX patterns, onboarding, and checkout flows.",
    href: "https://mobbin.com",
    previewImage: "/assets/resources/previews/mobbin.png",
    tall: true,
    darkBg: "#0b0b0c",
  },
  {
    id: "raylight",
    name: "Raylight",
    note: "Turning static product screens into crisp 3D launch reels and portfolio showcase videos.",
    href: "https://www.raylight.app",
    previewImage: "/assets/resources/previews/raylight.jpg",
    tall: false,
    darkBg: "#111827",
  },
  {
    id: "recent-design",
    name: "Recent.design",
    note: "Tracking sharp visual craft, editorial typography, and modern interaction details.",
    href: "https://recent.design",
    previewImage: "/assets/resources/previews/recent-design.png",
    tall: false,
    darkBg: "#18181b",
  },
  {
    id: "pinterest",
    name: "Pinterest",
    note: "Building visual moodboards for color palettes, packaging, and art direction.",
    href: "https://www.pinterest.com",
    previewImage: "/assets/resources/previews/pinterest.png",
    tall: true,
    darkBg: "#1f1215",
  },
  {
    id: "aceternity-ui",
    name: "Aceternity UI",
    note: "High-craft React & Tailwind micro-interactions, spotlight cards, and motion primitives.",
    href: "https://ui.aceternity.com",
    previewImage: "/assets/resources/previews/aceternity.png",
    tall: false,
    darkBg: "#09090b",
  },
  {
    id: "awwwards",
    name: "Awwwards",
    note: "Benchmarking world-class web storytelling, transitions, and editorial grid pacing.",
    href: "https://www.awwwards.com",
    tall: false,
    darkBg: "#141414",
  },
  {
    id: "navbar-gallery",
    name: "Navbar Gallery",
    note: "Studying clean navigation hierarchies, floating docks, and responsive header patterns.",
    href: "https://www.navbar.gallery",
    previewImage: "/assets/resources/previews/navbar-gallery.webp",
    tall: false,
    darkBg: "#0f172a",
  },
];

// 4. Bookshelf — Evan Elubah Wooden Bookshelf style (9 books)
export const BOOKS: BookItem[] = [
  {
    id: "design-of-everyday-things",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    coverImage: "/assets/resources/books/design-of-everyday-things.jpg",
    fallbackBg: "#f5c518",
    fallbackInk: "#111827",
  },
  {
    id: "steal-like-an-artist",
    title: "Steal Like an Artist",
    author: "Austin Kleon",
    coverImage: "/assets/resources/books/steal-like-an-artist.jpg",
    fallbackBg: "#111111",
    fallbackInk: "#ffffff",
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    coverImage: "/assets/resources/books/atomic-habits.jpg",
    fallbackBg: "#f4f1ea",
    fallbackInk: "#1c1917",
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    coverImage: "/assets/resources/books/psychology-of-money.jpg",
    fallbackBg: "#f8fafc",
    fallbackInk: "#0f172a",
  },
  {
    id: "why-you-act",
    title: "Why You Act the Way You Do",
    author: "Tim LaHaye",
    coverImage: "/assets/resources/books/why-you-act.jpg",
    fallbackBg: "#1e3a5f",
    fallbackInk: "#ffffff",
  },
  {
    id: "success-systems",
    title: "Success Systems",
    author: "David Oyedepo",
    coverImage: "/assets/resources/books/success-systems.jpg",
    fallbackBg: "#7c2d12",
    fallbackInk: "#ffffff",
  },
  {
    id: "attitude-is-everything",
    title: "Attitude Is Everything",
    author: "Jeff Keller",
    coverImage: "/assets/resources/books/attitude-is-everything.jpg",
    fallbackBg: "#0f766e",
    fallbackInk: "#ffffff",
  },
  {
    id: "how-to-talk-to-anyone",
    title: "How to Talk to Anyone, Anytime, Anywhere",
    author: "Larry King",
    coverImage: "/assets/resources/books/how-to-talk-to-anyone.jpg",
    fallbackBg: "#1d4ed8",
    fallbackInk: "#ffffff",
  },
  {
    id: "become-a-better-you",
    title: "Become a Better You",
    author: "Joel Osteen",
    coverImage: "/assets/resources/books/become-a-better-you.jpg",
    fallbackBg: "#312e81",
    fallbackInk: "#ffffff",
  },
];

// 5. Articles & Videos Worth Watching — Stacked divided list
export const ARTICLES_AND_VIDEOS: ArticleVideoItem[] = [
  {
    id: "mobbin-onboarding",
    title: "I Studied 1,460 Onboarding Flows. Here's What I Found.",
    summary:
      "Data-backed patterns from Mobbin on reducing first-session friction and getting users to value faster.",
    actionLabel: "Watch",
    href: "https://youtu.be/Qsq-Sj_rojU?si=5bNPYwbvcyFLG8o6",
  },
  {
    id: "mobbin-paywalls",
    title: "We Studied 2,995 Paywalls. Here's What Actually Converts.",
    summary:
      "Clear breakdown of pricing hierarchy, trust cues, and conversion patterns across top consumer apps.",
    actionLabel: "Watch",
    href: "https://youtu.be/9ypqs_2fAl8?si=E8zHL0T9Q_O5mUiw",
  },
  {
    id: "app-breakdown-addictive",
    title: "How to Design an App So Addictive People Can't Stop Using It",
    summary:
      "Sharp teardown of behavioral loops, micro-rewards, and retention mechanics in everyday consumer apps.",
    actionLabel: "Watch",
    href: "https://youtu.be/NHIq3HnokOI?si=KXp70qWP25n4dVkv",
  },
  {
    id: "app-breakdown-finch",
    title: "Finch: The Self-Care App That's Actually Addictive",
    summary:
      "How emotional design, gentle feedback, and thoughtful visual personality turn habits into delight.",
    actionLabel: "Watch",
    href: "https://youtu.be/xjhy91FlemQ?si=1QOz38x9vCLKREVw",
  },
  {
    id: "laws-of-ux",
    title: "Laws of UX — Psychology Heuristics for Interfaces",
    summary:
      "My quick reference whenever I'm simplifying dense enterprise tables or reducing decision fatigue.",
    actionLabel: "Read",
    href: "https://lawsofux.com",
  },
  {
    id: "nng-usability",
    title: "10 Usability Heuristics for User Interface Design",
    summary:
      "Still the sharpest checklist for auditing complex HR and marketplace flows before engineering handoff.",
    actionLabel: "Read",
    href: "https://www.nngroup.com/articles/ten-usability-heuristics/",
  },
];
