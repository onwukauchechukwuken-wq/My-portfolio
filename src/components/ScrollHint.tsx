"use client";

import { useEffect, useState } from "react";

const LABEL = "Scroll to see more";

export default function ScrollHint() {
  const [visible, setVisible] = useState(true);
  const [waving, setWaving] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY < 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Gentle periodic character wave (julius.fm-style subtle cue)
  useEffect(() => {
    if (!visible) return;
    let waveTimeout: ReturnType<typeof setTimeout> | undefined;

    const triggerWave = () => {
      setWaving(true);
      waveTimeout = setTimeout(() => setWaving(false), 1400);
    };

    const initialTimer = setTimeout(triggerWave, 1400);
    const interval = setInterval(triggerWave, 5200);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
      if (waveTimeout) clearTimeout(waveTimeout);
    };
  }, [visible]);

  const handleClick = () => {
    const workSection = document.getElementById("work");
    if (workSection) {
      workSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  };

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 pointer-events-none transition-all duration-500 ease-out ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3"
      }`}
    >
      {/* Progressive backdrop blur melting smoothly upward */}
      <div
        aria-hidden="true"
        className="w-full h-[132px]"
        style={{
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 42%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 42%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Soft elliptical radial fade matching page background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[126px]"
        style={{
          background:
            "radial-gradient(68% 132% at 50% 132%, rgb(var(--bg-page-rgb)) 0%, rgb(var(--bg-page-rgb)) 48%, rgba(var(--bg-page-rgb), 0.82) 68%, rgba(var(--bg-page-rgb), 0.4) 84%, transparent 100%)",
        }}
      />

      {/* Floating "Scroll to see more" indicator */}
      <div className="absolute inset-x-0 bottom-[22px] sm:bottom-[26px] flex justify-center">
        <button
          type="button"
          onClick={handleClick}
          aria-label={LABEL}
          tabIndex={visible ? 0 : -1}
          className={`group inline-flex items-center gap-[8px] px-[14px] py-[8px] font-geist text-[14px] sm:text-[15px] font-normal tracking-[-0.01em] text-[var(--fg-tertiary)] hover:text-[var(--fg-primary)] transition-colors duration-200 cursor-pointer ${
            visible ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <span aria-hidden="true" className="inline-flex">
            {LABEL.split("").map((char, idx) => (
              <span
                key={idx}
                className={waving ? "scroll-hint-char inline-block" : "inline-block"}
                style={
                  waving
                    ? ({ "--char-i": idx } as React.CSSProperties)
                    : undefined
                }
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={`size-[16px] shrink-0 transition-transform duration-200 group-hover:translate-y-[2px] ${
              waving ? "scroll-hint-char" : ""
            }`}
            style={
              waving
                ? ({ "--char-i": LABEL.length + 1 } as React.CSSProperties)
                : undefined
            }
          >
            <path
              d="M8 2.5v10.5M3.5 8.5L8 13l4.5-4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
