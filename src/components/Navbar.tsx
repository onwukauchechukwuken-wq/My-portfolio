"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  {
    label: "Home",
    href: "/",
    icon: "/assets/icon-home.svg",
    external: false,
  },
  {
    label: "About",
    href: "/about",
    icon: "/assets/icon-about.svg",
    external: false,
  },
  {
    label: "Resources",
    href: "/resources",
    icon: "/assets/icon-case-studies.svg",
    external: false,
  },
  {
    label: "Resume",
    href: "https://docs.google.com/document/d/1ofcypyU9xk9cnshQYRKn8mjdQsXvf6ql0kZ3oErnoLk/edit?usp=sharing",
    icon: "/assets/icon-resume.svg",
    external: true,
  },
  {
    label: "Explorations",
    href: "/explorations",
    icon: "/assets/icon-publications.svg",
    external: false,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (drawerOpen) return;
      const currentY = window.scrollY;
      const lastY = lastScrollYRef.current;

      setScrolled(currentY > 24);

      if (currentY <= 40) {
        setVisible(true);
      } else if (currentY < lastY - 4) {
        setVisible(true);
      } else if (currentY > lastY + 8 && currentY > 96) {
        setVisible(false);
      }

      lastScrollYRef.current = currentY;
    };

    lastScrollYRef.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [drawerOpen]);

  // Close drawer & show navbar on route change
  useEffect(() => {
    setDrawerOpen(false);
    setVisible(true);
    setScrolled(false);
    lastScrollYRef.current = 0;
  }, [pathname]);

  // Lock body scroll & close on Escape when mobile drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`sticky top-0 w-full pt-[14px] md:pt-[20px] pb-[10px] md:pb-[12px] px-4 md:px-6 flex justify-center z-40 transition-all duration-300 ease-out ${
          visible || drawerOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        {/* Mobile Top Bar (< md) */}
        <div
          className={`flex md:hidden items-center justify-between w-full px-3 py-2 rounded-[14px] transition-all duration-300 ${
            scrolled
              ? "bg-[var(--bg-nav)] backdrop-blur-md border border-[var(--stroke-subtle)] shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)]"
              : "bg-transparent border border-transparent"
          }`}
        >
          <Link
            href="/"
            className="flex items-center gap-[10px] text-[var(--fg-primary)]"
          >
            <img
              src="/assets/avatar-uche.png"
              alt="Uche Onwuka"
              className="size-[30px] rounded-[6px] object-cover theme-icon"
            />
            <span className="font-editorial text-[19px] leading-none tracking-[-0.01em]">
              Uche Onwuka
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle className="size-[40px] bg-[var(--bg-card)]/90 border border-[var(--stroke-subtle)]" />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="size-[40px] rounded-[10px] bg-[var(--bg-card)]/90 border border-[var(--stroke-subtle)] flex items-center justify-center text-[var(--fg-primary)] active:scale-95 transition-transform cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tablet & Desktop Centered Navbar (>= md) */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center gap-1 p-[8px] rounded-[16px] max-w-full overflow-x-auto no-scrollbar transition-all duration-300 ${
            scrolled
              ? "bg-[var(--bg-nav)] backdrop-blur-md border border-[var(--stroke-subtle)] shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)]"
              : "bg-transparent border border-transparent"
          }`}
        >
          <ul className="flex items-center gap-0">
            {navItems.map((item) => {
              const isActive =
                !item.external &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href));

              const linkClass = `group flex items-center gap-[6px] px-[12px] py-[8px] rounded-[8px] text-[15px] lg:text-[16px] leading-normal transition-all duration-200 ${
                isActive
                  ? "text-[var(--fg-primary)] font-medium bg-[var(--bg-card)]"
                  : "text-[var(--fg-primary)]/85 font-normal hover:text-[var(--fg-primary)] hover:bg-[var(--bg-card)]/70"
              }`;

              const inner = (
                <>
                  <span className="relative shrink-0 size-[16px] inline-flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-[1px]">
                    <img
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="size-[16px] block theme-icon"
                    />
                  </span>
                  <span className="whitespace-nowrap">{item.label}</span>
                </>
              );

              return (
                <li key={item.label} className="shrink-0">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link href={item.href} className={linkClass}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <span
            aria-hidden="true"
            className="h-5 w-px bg-[var(--stroke-subtle)] mx-1 shrink-0"
          />
          <ThemeToggle className="size-[36px] shrink-0" />
        </nav>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          drawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-[#0f172a]/35 backdrop-blur-[2px]"
        />

        {/* Sidebar Panel */}
        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 bottom-0 w-[82vw] max-w-[320px] bg-[#faf9f5] border-l border-[#787774]/20 shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col gap-8">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#e7e5e4]">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/avatar-uche.png"
                  alt="Uche Onwuka"
                  className="size-[32px] rounded-[6px] object-cover"
                />
                <span className="font-editorial text-[20px] text-[#0f172a]">
                  Menu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="size-[38px] rounded-[10px] bg-[#f0ede7] border border-[#787774]/25 flex items-center justify-center text-[#0f172a] active:scale-95 transition-transform cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <nav>
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive =
                    !item.external &&
                    (item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href));

                  const mobileClass = `flex items-center gap-3 px-4 py-3.5 rounded-[12px] text-[16px] transition-colors ${
                    isActive
                      ? "bg-[#f0ede7] text-[#0f172a] font-medium"
                      : "text-[#57534e] hover:bg-[#f0ede7]/60 hover:text-[#0f172a]"
                  }`;

                  const inner = (
                    <>
                      <img
                        src={item.icon}
                        alt=""
                        width={18}
                        height={18}
                        className="size-[18px] shrink-0 theme-icon"
                      />
                      <span>{item.label}</span>
                    </>
                  );

                  return (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setDrawerOpen(false)}
                          className={mobileClass}
                        >
                          {inner}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          className={mobileClass}
                        >
                          {inner}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Drawer Footer Quick Actions */}
          <div className="pt-5 border-t border-[#e7e5e4] flex flex-col gap-3">
            <a
              href="mailto:Onwukauchechukwuken@gmail.com"
              className="w-full bg-black rounded-[10px] p-[1px] pb-[2px] h-[44px] inline-flex"
            >
              <span className="w-full h-full bg-gradient-to-b from-black to-[#444444] border-t border-l border-r border-[#646464] rounded-[9px] flex items-center justify-center gap-[6px] px-[18px]">
                <span className="font-geist font-medium text-[14px] text-white">
                  Email Me
                </span>
                <img
                  src="/assets/icon-arrow-up-right-white.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="size-[15px]"
                />
              </span>
            </a>
            <p className="text-[12px] text-[#78716c] text-center">
              Lagos, Nigeria · Available for work
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
