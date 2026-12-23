import type { Metadata } from "next";
import { Geist, Lato } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";

const eightiesComeback = localFont({
  src: [
    {
      path: "./fonts/EightiesComeback-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/EightiesComeback-Medium.otf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-eighties-comeback",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ucheonwuka.site"),
  title: {
    default: "Uchechukwu Onwuka — Product Designer",
    template: "%s — Uchechukwu Onwuka",
  },
  description:
    "Product Designer crafting clear, scalable systems for B2B software and consumer marketplaces. Based in Lagos, Nigeria.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ucheonwuka.site",
    siteName: "Uchechukwu Onwuka",
    title: "Uchechukwu Onwuka — Product Designer",
    description:
      "Product Designer crafting clear, scalable systems for B2B software and consumer marketplaces. Based in Lagos, Nigeria.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Uchechukwu Onwuka — Product Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Uchechukwu Onwuka — Product Designer",
    description:
      "Product Designer crafting clear, scalable systems for B2B software and consumer marketplaces. Based in Lagos, Nigeria.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeInitScript = `
    (function() {
      try {
        var saved = localStorage.getItem("theme");
        var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        if (saved === "dark" || (!saved && prefersDark)) {
          document.documentElement.classList.add("dark");
        }
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${eightiesComeback.variable} ${lato.variable} ${geist.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--fg-primary)] antialiased">
        <SmoothScroll />
        <Navbar />
        <main className="flex-1 w-full">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
