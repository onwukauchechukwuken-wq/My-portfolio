"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
}

interface CaseStudyContentsProps {
  items: TocItem[];
}

export default function CaseStudyContents({ items }: CaseStudyContentsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "overview");
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.02 }
    );

    sections.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [items]);

  const handleJump = (id: string) => {
    setActiveId(id);
    setIsMobileOpen(false);
    setIsHovered(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeLabel = items[activeIndex]?.label ?? items[0]?.label ?? "Overview";

  // SVG progress ring geometry for compact mobile/tablet pill
  const radius = 6.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  return (
    <>
      {/* Desktop: Auto-hidden tick-mark scrubber rail on right edge (MasteryHive style) */}
      <nav
        aria-label="Case study contents"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="hidden xl:flex fixed right-[24px] top-1/2 -translate-y-1/2 z-40 items-center"
      >
        {/* Expandable Contents Panel (slides in smoothly on hover) */}
        <div
          className={`mr-[14px] w-[224px] rounded-[16px] bg-[#fcfbf8]/95 backdrop-blur-md border border-[rgba(120,119,116,0.22)] shadow-[0_18px_48px_-18px_rgba(15,23,42,0.18)] p-[10px] transition-all duration-200 origin-right ${
            isHovered
              ? "opacity-100 translate-x-0 scale-100 pointer-events-auto"
              : "opacity-0 translate-x-[8px] scale-[0.97] pointer-events-none"
          }`}
        >
          <p className="px-[10px] pt-[4px] pb-[8px] font-geist text-[11px] uppercase tracking-[0.08em] text-[#78716c]">
            Contents
          </p>
          <div className="flex flex-col gap-[2px]">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className={`text-left px-[10px] py-[6px] rounded-[8px] text-[13px] leading-[1.35] transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    isActive
                      ? "bg-[#f0ede7] text-[#0f172a] font-medium"
                      : "text-[#57534e] hover:bg-[#f0ede7]/60 hover:text-[#0f172a]"
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="size-[6px] rounded-full bg-[#0f172a] shrink-0"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Collapsed Tick-Mark Rail */}
        <div
          className="flex flex-col items-end gap-[7px] py-[12px] pl-[12px] pr-[2px] cursor-pointer"
          aria-hidden="true"
        >
          {items.map((item, idx) => {
            const isActive = item.id === activeId;
            return (
              <div key={item.id} className="flex flex-col items-end gap-[7px]">
                {/* Major section tick */}
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => handleJump(item.id)}
                  title={item.label}
                  className={`block rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "w-[22px] h-[5px] bg-[#0f172a] shadow-[0_0_10px_rgba(15,23,42,0.28)]"
                      : "w-[14px] h-[2px] bg-[#a8a29e]/70 hover:bg-[#0f172a]"
                  }`}
                />
                {/* Minor decorative ticks between sections */}
                {idx < items.length - 1 && (
                  <>
                    <span className="block w-[7px] h-[1.5px] rounded-full bg-[#d6d3d1]/80" />
                    <span className="block w-[7px] h-[1.5px] rounded-full bg-[#d6d3d1]/80" />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Tablet / Mobile: Compact floating bottom pill with scroll progress ring */}
      <div className="xl:hidden fixed bottom-[20px] left-1/2 -translate-x-1/2 z-40 flex flex-col items-center">
        {isMobileOpen && (
          <div className="mb-[10px] w-[260px] max-h-[60vh] overflow-y-auto rounded-[16px] bg-[#fcfbf8]/95 backdrop-blur-md border border-[rgba(120,119,116,0.24)] shadow-[0_20px_50px_-16px_rgba(15,23,42,0.22)] p-[8px]">
            <p className="px-[10px] pt-[4px] pb-[6px] font-geist text-[11px] uppercase tracking-[0.08em] text-[#78716c]">
              Contents
            </p>
            <div className="flex flex-col gap-[2px]">
              {items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJump(item.id)}
                    className={`text-left px-[10px] py-[7px] rounded-[8px] text-[13px] transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#f0ede7] text-[#0f172a] font-medium"
                        : "text-[#57534e] hover:bg-[#f0ede7]/60 hover:text-[#0f172a]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsMobileOpen((v) => !v)}
          className="flex items-center gap-[9px] px-[14px] py-[8px] rounded-full bg-[#fcfbf8]/92 backdrop-blur-md border border-[rgba(120,119,116,0.28)] shadow-[0_10px_28px_-10px_rgba(15,23,42,0.2)] text-[13px] font-medium text-[#0f172a] cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" className="-rotate-90 shrink-0">
            <circle
              cx="8"
              cy="8"
              r={radius}
              fill="none"
              stroke="rgba(120,119,116,0.25)"
              strokeWidth="2"
            />
            <circle
              cx="8"
              cy="8"
              r={radius}
              fill="none"
              stroke="#0f172a"
              strokeWidth="2"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
          <span className="max-w-[160px] truncate">{activeLabel}</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className={`transition-transform duration-200 text-[#78716c] ${
              isMobileOpen ? "rotate-180" : ""
            }`}
          >
            <path
              d="M2.5 7.5L6 4L9.5 7.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </>
  );
}
