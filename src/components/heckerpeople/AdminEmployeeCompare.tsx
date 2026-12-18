"use client";

import { useRef, useState } from "react";

export default function AdminEmployeeCompare() {
  const [splitPercent, setSplitPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateSplitFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(18, Math.min(82, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="w-full rounded-[24px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[12px] sm:p-[20px]">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[1512/982] rounded-[14px] overflow-hidden border border-black/10 bg-white select-none shadow-[0_20px_44px_-24px_rgba(15,23,42,0.22)] cursor-ew-resize touch-none"
      >
        {/* Right Layer: Employee Attendance View */}
        <img
          src="/assets/heckerpeople/emp-attendance.png"
          alt="HeckerPeople Employee Attendance View"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 size-full object-cover object-top block"
        />

        {/* Left Clipped Layer: HR Admin Attendance View */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
          }}
        >
          <img
            src="/assets/heckerpeople/admin-attendance.jpg"
            alt="HeckerPeople HR Admin Attendance View"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 size-full object-cover object-top block"
          />
        </div>

        {/* Draggable Vertical Seam + Side Labels */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#005FAD] shadow-[0_0_12px_rgba(0,95,173,0.45)] pointer-events-none"
          style={{ left: `${splitPercent}%` }}
        >
          {/* Left & Right Labels Flanking the Drag Handle */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center gap-[10px]">
            <span className="px-[10px] py-[4px] rounded-full bg-[#0f172a]/90 backdrop-blur-xs text-white font-geist text-[11px] font-medium whitespace-nowrap shadow-sm">
              Admin
            </span>

            <div className="size-[34px] rounded-full bg-[#005FAD] text-white border-2 border-white shadow-md flex items-center justify-center shrink-0">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
              </svg>
            </div>

            <span className="px-[10px] py-[4px] rounded-full bg-[#005FAD]/95 backdrop-blur-xs text-white font-geist text-[11px] font-medium whitespace-nowrap shadow-sm">
              Employee
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
