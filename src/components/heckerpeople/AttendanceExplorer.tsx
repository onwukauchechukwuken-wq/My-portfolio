"use client";

import { useState } from "react";

const calendarRules = [
  {
    id: "present",
    date: "Tue, 1 Apr",
    tag: "Present",
    tagBg: "bg-[#e7f8ee] text-[#15803d] border-[#bbf7d0]",
    accent: "bg-[#22c55e]",
    summary: "Clock in 9:23am · Clock out 5:31pm",
    trigger: "Captured via office biometric terminal or mobile companion app.",
    approval: "No manual approval required; synced directly to HR Attendance.",
    payrollImpact: "Counts as a full worked day toward April net salary.",
  },
  {
    id: "exemption",
    date: "Tue, 8 Apr",
    tag: "Exemption",
    tagBg: "bg-[#fceef3] text-[#be185d] border-[#fbcfe8]",
    accent: "bg-[#ec4899]",
    summary: "Approved exemption for medical reasons",
    trigger:
      "Employee submits an Exemption overlay with supporting note & date range.",
    approval:
      "Routes through the company's configured approval levels; flags conflicts if overlapping.",
    payrollImpact:
      "Excuses the missing biometric punch so payroll does not silently deduct pay.",
  },
  {
    id: "leave",
    date: "Wed, 16 Apr",
    tag: "Leave - PTO",
    tagBg: "bg-[#f3e8ff] text-[#7e22ce] border-[#e9d5ff]",
    accent: "bg-[#a855f7]",
    summary: "Approved time off for 8 working days",
    trigger:
      "Submitted via Apply for Leave drawer with leave type & calendar date selector.",
    approval:
      "Unit Head & HR approve in-app; employee sees live Pending → Approved badge.",
    payrollImpact:
      "Deducted from PTO balance while preserving full paid status on payroll.",
  },
  {
    id: "holiday",
    date: "Fri, 18 Apr",
    tag: "Public Holiday",
    tagBg: "bg-[#e0f2fe] text-[#0369a1] border-[#bae6fd]",
    accent: "bg-[#06B6E9]",
    summary: "Good Friday — General public holiday declared in Nigeria",
    trigger:
      "Configured once by HR Admin under Organization → Holidays for all locations.",
    approval: "Auto-applied across every employee calendar without requests.",
    payrollImpact:
      "Protected non-working day; never misclassified as Absent when no clock-in exists.",
  },
];

export default function AttendanceExplorer() {
  const [openId, setOpenId] = useState<string>("exemption");

  return (
    <div className="w-full flex flex-col gap-[24px]">
      {/* Real Employee Attendance Calendar Screen */}
      <div className="rounded-[20px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[12px] sm:p-[20px]">
        <div className="rounded-[14px] overflow-hidden border border-black/10 bg-white shadow-[0_20px_44px_-24px_rgba(15,23,42,0.22)]">
          <img
            src="/assets/heckerpeople/emp-attendance.png"
            alt="HeckerPeople Employee Attendance Calendar showing Present, Exemption, Leave, Public Holiday, and Absent states"
            loading="lazy"
            decoding="async"
            className="w-full h-auto block"
          />
        </div>
      </div>

      {/* Interactive "Same Calendar, Four Different Rules" Accordion */}
      <div className="rounded-[20px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[18px] sm:p-[24px] flex flex-col gap-[14px]">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h3 className="font-editorial text-[22px] text-[#0f172a] font-normal">
            Same calendar, four different payroll rules
          </h3>
          <span className="font-geist text-[12px] text-[#78716c]">
            Click any day type to inspect how it behaves
          </span>
        </div>

        <div className="flex flex-col gap-[8px]">
          {calendarRules.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-[14px] border transition-colors overflow-hidden ${
                  isOpen
                    ? "bg-[#faf9f5] border-[#0f172a]/25 shadow-xs"
                    : "bg-[#faf9f5]/75 border-[rgba(120,119,116,0.22)] hover:bg-[#faf9f5]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-[16px] py-[13px] flex flex-wrap items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-[12px]">
                    <span
                      className={`w-[4px] h-[22px] rounded-full ${item.accent} shrink-0`}
                    />
                    <span className="font-geist text-[13px] font-medium text-[#78716c] w-[78px] shrink-0">
                      {item.date}
                    </span>
                    <span
                      className={`px-[9px] py-[2px] rounded-full border font-geist text-[12px] font-medium ${item.tagBg}`}
                    >
                      {item.tag}
                    </span>
                    <span className="text-[14px] text-[#0f172a] hidden sm:inline">
                      {item.summary}
                    </span>
                  </div>

                  <span className="font-geist text-[12px] text-[#78716c]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-[16px] pb-[16px] pt-[6px] border-t border-[#e7e5e4] grid grid-cols-1 md:grid-cols-3 gap-[14px]">
                    <div className="flex flex-col gap-[3px]">
                      <span className="font-geist text-[11px] uppercase tracking-[0.06em] text-[#78716c]">
                        Source
                      </span>
                      <p className="text-[13px] leading-[1.5] text-[#0f172a]">
                        {item.trigger}
                      </p>
                    </div>
                    <div className="flex flex-col gap-[3px]">
                      <span className="font-geist text-[11px] uppercase tracking-[0.06em] text-[#78716c]">
                        Approval Logic
                      </span>
                      <p className="text-[13px] leading-[1.5] text-[#57534e]">
                        {item.approval}
                      </p>
                    </div>
                    <div className="flex flex-col gap-[3px]">
                      <span className="font-geist text-[11px] uppercase tracking-[0.06em] text-[#005FAD]">
                        Payroll Impact
                      </span>
                      <p className="text-[13px] leading-[1.5] text-[#0f172a] font-medium">
                        {item.payrollImpact}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
