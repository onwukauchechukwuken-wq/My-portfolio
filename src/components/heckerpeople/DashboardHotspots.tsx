"use client";

import { useState } from "react";

const hotspots = [
  {
    num: 1,
    title: "Non-blocking onboarding nudge",
    description:
      "A single progress banner (87% Complete) prompts employees to finish profile records without locking them out of daily tasks.",
    pos: { left: "58%", top: "10.5%" },
  },
  {
    num: 2,
    title: "Active KPIs up front",
    description:
      "Monthly deliverables and live achievement badges (45%) sit at the top of the workspace instead of being buried in year-end review forms.",
    pos: { left: "34%", top: "30%" },
  },
  {
    num: 3,
    title: "Attendance paired with request status",
    description:
      "Weekly biometric clock-ins sit right beside live Leave and Exemption statuses (Pending, Approved, Declined) so staff never chase HR for updates.",
    pos: { left: "73%", top: "59%" },
  },
  {
    num: 4,
    title: "One-click payslip access",
    description:
      "Net pay cards (₦300,015.64) and instant A4 PDF Download Payslip buttons eliminate repetitive email requests to payroll every month.",
    pos: { left: "40%", top: "88%" },
  },
];

export default function DashboardHotspots() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full rounded-[24px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[16px] sm:p-[24px] flex flex-col lg:flex-row items-center gap-[24px] lg:gap-[28px]">
      {/* Left: Annotated Employee Dashboard Frame */}
      <div className="relative flex-1 w-full rounded-[14px] overflow-hidden border border-black/10 bg-white shadow-[0_20px_44px_-24px_rgba(15,23,42,0.2)]">
        <img
          src="/assets/heckerpeople/emp-dashboard.png"
          alt="HeckerPeople Employee Dashboard annotated overview"
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none"
        />

        {/* Overlaid Numbered Hotspot Pins */}
        {hotspots.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.num}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Highlight ${item.num}: ${item.title}`}
              aria-pressed={isActive}
              style={{ left: item.pos.left, top: item.pos.top }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 size-[24px] sm:size-[26px] rounded-full grid place-items-center font-geist text-[12px] font-semibold leading-none text-white bg-[#0f172a] cursor-pointer outline-none transition-all duration-200 ease-out ${
                isActive
                  ? "z-20 scale-[1.2] shadow-[0_0_0_2.5px_#ffffff,0_0_0_7px_rgba(15,23,42,0.24),0_6px_14px_-2px_rgba(0,0,0,0.35)]"
                  : "z-10 scale-100 opacity-90 hover:opacity-100 hover:scale-[1.1] shadow-[0_0_0_2.5px_#ffffff,0_4px_12px_-2px_rgba(0,0,0,0.35)]"
              }`}
            >
              {item.num}
            </button>
          );
        })}
      </div>

      {/* Right: 4 Vertical Synced Callouts (Side-by-Side Layout) */}
      <div className="w-full lg:w-[296px] shrink-0 flex flex-col gap-[8px]">
        {hotspots.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.num}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className={`text-left flex items-start gap-[12px] p-[14px] rounded-[12px] transition-colors duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#0f172a] ${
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
                {item.num}
              </span>
              <div className="flex flex-col gap-[3px]">
                <span className="text-[14px] font-semibold leading-[1.35] text-[#0f172a]">
                  {item.title}
                </span>
                <span className="text-[12.5px] leading-[1.5] text-[#57534e]">
                  {item.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
