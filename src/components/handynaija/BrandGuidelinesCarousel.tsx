"use client";

import { useRef, useState } from "react";

const brandSlides = [
  {
    src: "/assets/Brand%20Guideline%20Image1.jpg",
    alt: "HandyNaija Brand Guidelines — Logo & App Icon",
  },
  {
    src: "/assets/Brand%20Guideline%20Image2.jpg",
    alt: "HandyNaija Brand Guidelines — Typography & Color Palette",
  },
  {
    src: "/assets/Brand%20Guideline%20Image3.jpg",
    alt: "HandyNaija Brand Guidelines — Brand Identity & Copy",
  },
  {
    src: "/assets/Brand%20Guideline%20Image4.jpg",
    alt: "HandyNaija Brand Guidelines — Marketing Website",
  },
];

export default function BrandGuidelinesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const scrollBySlide = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "right" ? 820 : -820,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full flex flex-col gap-[36px]">
      {/* Header + Prev/Next Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-[12px] max-w-[774px]">
          <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
            Brand Guidelines
          </h2>
          <p className="text-[16px] leading-[1.5] text-[#57534e]">
            I built HandyNaija&apos;s brand guidelines combining a lime-green
            palette, clear typography, and custom trade illustrations and
            carried that identity into a marketing website designed to drive app
            downloads.
          </p>
        </div>

        <div className="flex items-center gap-[8px] shrink-0">
          <button
            type="button"
            onClick={() => scrollBySlide("left")}
            disabled={!canScrollLeft}
            aria-label="Previous brand slide"
            className={`bg-gradient-to-b from-black to-[#444444] border border-[#646464] rounded-full size-[34px] flex items-center justify-center text-white transition-all cursor-pointer ${
              canScrollLeft
                ? "opacity-100 hover:brightness-110"
                : "opacity-35 cursor-not-allowed"
            }`}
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
              <path d="M19 12H5M11 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollBySlide("right")}
            disabled={!canScrollRight}
            aria-label="Next brand slide"
            className={`bg-gradient-to-b from-black to-[#444444] border border-[#646464] rounded-full size-[34px] flex items-center justify-center text-white transition-all cursor-pointer ${
              canScrollRight
                ? "opacity-100 hover:brightness-110"
                : "opacity-35 cursor-not-allowed"
            }`}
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
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal Slides Track */}
      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        className="flex items-stretch gap-[20px] overflow-x-auto no-scrollbar pb-2"
      >
        {brandSlides.map((slide) => (
          <div
            key={slide.src}
            className="shrink-0 w-[86vw] sm:w-[680px] lg:w-[800px] aspect-[16/10] lg:h-[500px] lg:aspect-auto bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[24px] overflow-hidden flex items-center justify-center"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover block"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
