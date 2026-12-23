"use client";

import { useEffect, useRef, useState } from "react";

interface PreviewCard {
  id: string;
  title: string;
  category: string;
  type: "single" | "dual";
  images: string[];
  imageClass: string;
}

const previewCards: PreviewCard[] = [
  {
    id: "constellation-dashboard",
    title: "Constellation Finance",
    category: "SaaS Analytics Dashboard",
    type: "single",
    images: ["/assets/hero-card-1.png"],
    imageClass:
      "w-[80%] max-w-[550px] aspect-[550/337.33] rounded-[12px] shadow-sm",
  },
  {
    id: "foresight-lms",
    title: "Foresight Learning",
    category: "EdTech Course Platform",
    type: "single",
    images: ["/assets/hero-card-2.jpg"],
    imageClass:
      "w-[80%] max-w-[550px] aspect-[550/391.11] rounded-[12px] shadow-sm",
  },
  {
    id: "mobile-preview-1",
    title: "Mobile Experience",
    category: "iOS Product Design",
    type: "single",
    images: ["/assets/hero-card-3.png"],
    imageClass: "w-[44%] max-w-[300px] aspect-[300/411] translate-y-[36px]",
  },
  {
    id: "webapp-preview-4",
    title: "Web Interface",
    category: "Product Exploration",
    type: "single",
    images: ["/assets/hero-card-4.jpg"],
    imageClass:
      "w-[63%] max-w-[430px] aspect-[430/503.46] rounded-[12px] translate-y-[54px]",
  },
  {
    id: "dual-mobile-5",
    title: "Mobile Flows",
    category: "Consumer App",
    type: "dual",
    images: ["/assets/hero-card-5a.png", "/assets/hero-card-5b.png"],
    imageClass: "",
  },
  {
    id: "design-system-6",
    title: "Component Craft",
    category: "UI Architecture",
    type: "single",
    images: ["/assets/hero-card-6.jpg"],
    imageClass:
      "w-[54%] max-w-[369.5px] aspect-[369.5/330] rounded-[12px] -translate-y-[6px]",
  },
];

// Gentle speed in pixels per second
const AUTO_SCROLL_SPEED_PX_PER_SEC = 36;

export default function HeroCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const exactScrollLeftRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  // Seamless infinite wrap helper
  const normalizeScroll = (el: HTMLDivElement) => {
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;

    if (el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
      exactScrollLeftRef.current = el.scrollLeft;
    } else if (el.scrollLeft < 0) {
      el.scrollLeft += halfWidth;
      exactScrollLeftRef.current = el.scrollLeft;
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    exactScrollLeftRef.current = el.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isHoveredRef.current && !isDraggingRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          exactScrollLeftRef.current += AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
          if (exactScrollLeftRef.current >= halfWidth) {
            exactScrollLeftRef.current -= halfWidth;
          }
          el.scrollLeft = exactScrollLeftRef.current;
        }
      } else {
        // Keep exact tracker synced with manual swipe/drag position
        exactScrollLeftRef.current = el.scrollLeft;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.pageX;
    dragStartScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = containerRef.current;
    if (!el) return;
    e.preventDefault();
    const walk = (e.pageX - dragStartXRef.current) * 1.15;
    const halfWidth = el.scrollWidth / 2;
    let nextScroll = dragStartScrollLeftRef.current - walk;

    // Wrap seamlessly while dragging in either direction
    if (halfWidth > 0) {
      if (nextScroll < 0) {
        nextScroll += halfWidth;
        dragStartScrollLeftRef.current += halfWidth;
      } else if (nextScroll >= halfWidth) {
        nextScroll -= halfWidth;
        dragStartScrollLeftRef.current -= halfWidth;
      }
    }

    el.scrollLeft = nextScroll;
    exactScrollLeftRef.current = nextScroll;
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (containerRef.current) {
      normalizeScroll(containerRef.current);
      exactScrollLeftRef.current = containerRef.current.scrollLeft;
    }
  };

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el || isDraggingRef.current) return;
    // Wrap seamlessly during trackpad or touch swipe
    if (isHoveredRef.current) {
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        } else if (el.scrollLeft <= 0) {
          el.scrollLeft += halfWidth;
        }
      }
      exactScrollLeftRef.current = el.scrollLeft;
    }
  };

  const renderCard = (card: PreviewCard, key: string) => (
    <div
      key={key}
      className="relative shrink-0 w-[88vw] sm:w-[560px] lg:w-[660px] h-[300px] sm:h-[360px] lg:h-[400px] bg-[var(--bg-card)] border border-[var(--stroke-card)] rounded-[24px] overflow-hidden flex items-center justify-center"
    >
      {card.type === "single" ? (
        <div
          className={`relative overflow-hidden pointer-events-none ${card.imageClass}`}
        >
          <img
            src={card.images[0]}
            alt={card.title}
            draggable={false}
            className="size-full object-cover block select-none"
          />
        </div>
      ) : (
        <div className="flex items-center justify-center gap-[20px] h-[73%] pointer-events-none">
          {card.images.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`${card.title} screen ${idx + 1}`}
              draggable={false}
              className="h-full w-auto object-contain rounded-[10px] select-none"
            />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section
      aria-label="Selected UI Previews"
      className="hidden md:block w-full relative border-y border-[#787774]/15 py-[28px] lg:py-[36px]"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        endDrag();
      }}
    >
      {/* Continuous Auto-Scrolling & Draggable/Swipeable Track */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onScroll={handleScroll}
        onTouchStart={() => {
          isHoveredRef.current = true;
        }}
        onTouchEnd={() => {
          isHoveredRef.current = false;
          if (containerRef.current) {
            normalizeScroll(containerRef.current);
            exactScrollLeftRef.current = containerRef.current.scrollLeft;
          }
        }}
        className={`flex items-center overflow-x-auto no-scrollbar select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div className="flex items-center gap-[20px] pl-[20px] shrink-0">
          {previewCards.map((card) => renderCard(card, `set1-${card.id}`))}
        </div>
        <div
          aria-hidden="true"
          className="flex items-center gap-[20px] pl-[20px] shrink-0"
        >
          {previewCards.map((card) => renderCard(card, `set2-${card.id}`))}
        </div>
      </div>
    </section>
  );
}
