"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  explorations,
  type ExplorationCategory,
  type ExplorationItem,
} from "@/data/explorations";

type FilterValue = "all" | ExplorationCategory;

const uiCount = explorations.filter((i) => i.category === "ui").length;
const illustrationCount = explorations.filter(
  (i) => i.category === "illustration"
).length;

const filters: { value: FilterValue; label: string; count: number }[] = [
  { value: "all", label: "All", count: explorations.length },
  { value: "ui", label: "UI Designs", count: uiCount },
  { value: "illustration", label: "Illustrations", count: illustrationCount },
];

export default function ExplorationsGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [selectedItem, setSelectedItem] = useState<ExplorationItem | null>(
    null
  );

  const visibleItems =
    activeFilter === "all"
      ? explorations
      : explorations.filter((item) => item.category === activeFilter);

  // Lock body scroll & close modal on Escape
  useEffect(() => {
    if (!selectedItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="w-full pt-[48px] md:pt-[72px] pb-[28px] md:pb-[36px] px-5 sm:px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-[12px]">
          <h1 className="font-editorial text-[40px] sm:text-[48px] leading-[1.12] tracking-[-0.015em] text-[#0f172a] font-normal">
            Explorations
          </h1>
          <p className="text-[16px] sm:text-[17px] leading-[1.55] text-[#57534e] max-w-[40rem]">
            Design shots, UI experiments, and digital illustrations. Click any
            piece to inspect it up close.
          </p>
        </div>
      </section>

      {/* Filter Pills Bar */}
      <div className="w-full pb-[28px] md:pb-[36px] px-5 sm:px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter explorations"
            className="inline-flex items-center gap-[4px] bg-[#f0ede7] border border-[rgba(120,119,116,0.28)] rounded-full p-[4px]"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`inline-flex items-center gap-[6px] px-[14px] sm:px-[16px] py-[7px] rounded-full text-[13px] sm:text-[14px] font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#0f172a] text-white shadow-xs"
                      : "text-[#57534e] hover:text-[#0f172a]"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? "text-white/70" : "text-[#78716c]"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="hidden sm:block text-[13px] text-[#78716c]">
            Click a piece to open it.
          </p>
        </div>
      </div>

      {/* Natural-Aspect Masonry Grid (4-col desktop, 3-col tablet, 1-col mobile) */}
      <section className="w-full px-5 sm:px-6 md:px-10 pb-[40px]">
        <div className="max-w-[1200px] mx-auto columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-[18px]">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              aria-label={`Open ${item.title}`}
              className="group relative block w-full mb-[18px] break-inside-avoid rounded-[14px] overflow-hidden ring-1 ring-[rgba(120,119,116,0.22)] bg-[#f0ede7] text-left cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:ring-[rgba(120,119,116,0.45)] hover:shadow-[0_18px_36px_-18px_rgba(15,23,42,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f172a]"
              style={
                item.needsBg && item.backdrop
                  ? { background: item.backdrop }
                  : undefined
              }
            >
              {item.needsBg ? (
                <div className="w-full p-[22px] sm:p-[26px] flex items-center justify-center">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-auto max-h-[420px] object-contain block drop-shadow-[0_16px_30px_rgba(15,23,42,0.16)] transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
              )}

              {/* Evan-style Frosted Glass Hover Pill Tooltip */}
              <div className="pointer-events-none absolute bottom-[10px] left-[10px] right-[10px] flex items-center">
                <div className="inline-flex items-center gap-[8px] max-w-full px-[11px] py-[5px] rounded-full bg-black/60 backdrop-blur-md text-white text-[12px] leading-[16px] font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150">
                  <span className="truncate">{item.title}</span>
                  <span className="text-white/60 text-[11px] shrink-0">
                    {item.category === "ui" ? "UI" : "Art"}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Viewport-Contained Detail Modal (portaled to document.body, no scrolling needed) */}
      {selectedItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exploration-sheet-title"
          >
            {/* Scrim Backdrop */}
            <div
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-[3px] animate-[fade-in_0.2s_ease-out]"
            />

            {/* Centered Viewport-Fit Modal Container */}
            <div
              data-lenis-prevent
              className="relative z-10 w-full max-w-[1140px] h-[90svh] bg-[#faf9f5] rounded-[24px] shadow-[0_24px_64px_-12px_rgba(15,23,42,0.4)] ring-1 ring-[rgba(15,23,42,0.08)] flex flex-col overflow-hidden animate-[sheet-up_0.24s_cubic-bezier(0.22,1,0.36,1)]"
            >
              {/* Pinned Top-Right Frosted Close Button */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close detail view"
                className="absolute top-[20px] right-[20px] z-20 size-[36px] rounded-full bg-[#0f172a]/[0.08] hover:bg-[#0f172a]/[0.14] active:scale-95 backdrop-blur-md text-[#57534e] hover:text-[#0f172a] flex items-center justify-center transition-all cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {/* Airy Editorial Header */}
              <div className="shrink-0 px-7 sm:px-14 pt-8 sm:pt-10 pb-6 pr-16 flex flex-col gap-[8px]">
                <div className="flex items-center gap-[8px] text-[13px] leading-[18px] text-[#78716c]">
                  <span>
                    {selectedItem.category === "ui"
                      ? "UI Design"
                      : "Illustration"}
                  </span>
                  <span
                    aria-hidden="true"
                    className="size-[3px] rounded-full bg-[#78716c]/70"
                  />
                  <span>{selectedItem.tag}</span>
                </div>

                <h2
                  id="exploration-sheet-title"
                  className="font-editorial text-[26px] sm:text-[34px] leading-[1.15] tracking-[-0.015em] text-[#0f172a] font-normal"
                >
                  {selectedItem.title}
                </h2>

                <p className="text-[14px] sm:text-[16px] leading-[1.55] text-[#57534e] max-w-[46rem]">
                  {selectedItem.description}
                </p>
              </div>

              {/* Viewport-Fit Media Stage — Zero Clipping, Exact Aspect Fit */}
              <div className="flex-1 min-h-0 px-7 sm:px-14 pb-8 sm:pb-12 flex items-center justify-center">
                {selectedItem.needsBg ? (
                  <div
                    className="w-full h-full rounded-[16px] overflow-hidden ring-1 ring-[rgba(120,119,116,0.22)] p-6 sm:p-10 flex items-center justify-center"
                    style={
                      selectedItem.backdrop
                        ? { background: selectedItem.backdrop }
                        : { background: "#f0ede7" }
                    }
                  >
                    <img
                      src={selectedItem.src}
                      alt={selectedItem.title}
                      className="max-w-full max-h-full w-auto h-auto object-contain block drop-shadow-[0_18px_36px_rgba(15,23,42,0.2)]"
                    />
                  </div>
                ) : (
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    className="max-w-full max-h-full w-auto h-auto object-contain block rounded-[14px] ring-1 ring-[rgba(120,119,116,0.22)] shadow-[0_12px_32px_-12px_rgba(15,23,42,0.12)]"
                  />
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
