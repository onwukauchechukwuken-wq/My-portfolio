"use client";

import { useState } from "react";

const trustSignals = [
  {
    num: 1,
    title: "Quick Filter Pills",
    description:
      "Available Now, Nearest to Me, and Master Artisans cut urgent decision time.",
    pinPos: { left: "78%", top: "21%" },
  },
  {
    num: 2,
    title: "Verification Tier Badge",
    description:
      "Master Artisan / Expert status immediately replaces blind referrals.",
    pinPos: { left: "58%", top: "34.5%" },
  },
  {
    num: 3,
    title: "Volume & Rating Proof",
    description:
      "4.8 ★ · 172 completed tasks balances quality with proven reliability.",
    pinPos: { left: "66%", top: "55%" },
  },
  {
    num: 4,
    title: "Transparent Starting Rate",
    description:
      "Avg. ₦11,500 anchors expectations upfront so there are no gate surprises.",
    pinPos: { left: "74%", top: "63%" },
  },
];

export default function SelectProShowcase() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div className="flex-1 bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[24px] p-[20px] sm:p-[24px] flex flex-col sm:flex-row items-center justify-between gap-6">
      {/* iPhone Mockup Device (matches Milestone Escrow) with Overlaid Interactive Hotspot Pins */}
      <div className="relative w-[220px] sm:w-[244px] h-[464px] sm:h-[514px] rounded-[36px] sm:rounded-[40px] bg-[#161618] p-[7px] sm:p-[8px] shadow-[0_24px_48px_-20px_rgba(15,23,42,0.3)] ring-1 ring-black/15 shrink-0">
        {/* Dynamic Island */}
        <div
          aria-hidden="true"
          className="absolute top-[15px] left-1/2 -translate-x-1/2 w-[72px] h-[20px] rounded-full bg-black z-20"
        />

        {/* Phone Screen */}
        <div className="relative size-full rounded-[30px] sm:rounded-[32px] overflow-hidden bg-white">
          <img
            src="/assets/Select%20Pro%20Img.png"
            alt="HandyNaija Select Pro mobile screen"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top select-none"
          />
        </div>

        {/* Numbered Hotspot Pins */}
        {trustSignals.map((signal, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={signal.num}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Highlight ${signal.num}: ${signal.title}`}
              aria-pressed={isActive}
              style={{
                left: signal.pinPos.left,
                top: signal.pinPos.top,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 size-[24px] rounded-full grid place-items-center font-geist text-[12px] font-semibold leading-none text-white bg-[#0f172a] cursor-pointer outline-none transition-all duration-200 ease-out ${
                isActive
                  ? "z-20 scale-[1.2] shadow-[0_0_0_2.5px_#ffffff,0_0_0_7px_rgba(15,23,42,0.24),0_6px_14px_-2px_rgba(0,0,0,0.35)]"
                  : "z-10 scale-100 opacity-90 hover:opacity-100 hover:scale-[1.1] shadow-[0_0_0_2.5px_#ffffff,0_4px_12px_-2px_rgba(0,0,0,0.35)]"
              }`}
            >
              {signal.num}
            </button>
          );
        })}
      </div>

      {/* 4 Synced Trust Signal Callouts */}
      <div className="flex flex-col gap-[8px] w-full sm:w-[252px]">
        {trustSignals.map((signal, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={signal.num}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className={`text-left flex items-start gap-[12px] p-[12px] rounded-[10px] transition-colors duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#0f172a] ${
                isActive
                  ? "bg-[#fbf9f5] shadow-xs"
                  : "hover:bg-[#fbf9f5]/60"
              }`}
            >
              <span
                className={`size-[24px] rounded-full shrink-0 inline-flex items-center justify-center font-geist text-[12px] font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-[#0f172a] text-white"
                    : "border-[1.5px] border-[#0f172a]/35 text-[#0f172a]"
                }`}
              >
                {signal.num}
              </span>
              <div className="flex flex-col gap-[2px]">
                <span className="text-[13px] font-semibold leading-[1.4] text-[#0f172a]">
                  {signal.title}
                </span>
                <span className="text-[12px] leading-[1.5] text-[#57534e]">
                  {signal.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
