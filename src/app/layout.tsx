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
  title: "Uche Onwuka — Product Designer",
  description:
    "Product Designer currently working at Heckerbella, based in Lagos, Nigeria. Designing user interfaces, end-to-end experiences, and modular component libraries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${eightiesComeback.variable} ${lato.variable} ${geist.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#faf9f5] text-[#0f172a] antialiased">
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
