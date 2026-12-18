"use client";

import { useState } from "react";

const lifecycleSteps = [
  {
    num: 1,
    shortLabel: "Enroll & Onboard",
    asking:
      "Are all employee records, org hierarchies, and biometric templates actually linked before day one?",
    mustShow:
      "Structured 10-tab self-service profile, bulk CSV import for HR, and single/multi-employee biometric enrollment on the mobile companion.",
    goesWrong:
      "Staff exist in spreadsheets but not on biometric terminals—creating ghost attendance gaps that surface weeks later on payday.",
  },
  {
    num: 2,
    shortLabel: "Clock In",
    asking:
      "Did Maria clock in on time at the Lagos office, and is that log synced to HR without manual exports?",
    mustShow:
      "Biometric fingerprint verification on mobile/hardware with one-tap Transfer Data sync straight into the color-coded Attendance calendar.",
    goesWrong:
      "Paper sign-in sheets invite buddy-punching, and un-synced offline terminals leave entire departments marked Absent by mistake.",
  },
  {
    num: 3,
    shortLabel: "Leave & Exemptions",
    asking:
      "Can an employee request a 2-day medical exemption and know who needs to approve it without chasing emails?",
    mustShow:
      "Date-range pickers, live status badges (Pending, Approved, Declined), configurable multi-level approval chains, and conflicting-request alerts for HR.",
    goesWrong:
      "Verbal approvals on WhatsApp never reach payroll—so an approved medical exemption silently docks two days of pay.",
  },
  {
    num: 4,
    shortLabel: "KPI Appraisal",
    asking:
      "What deliverables am I being measured on this cycle, and how does my Unit Head score them fairly?",
    mustShow:
      "Time-boxed evaluation periods (e.g., April–May 2025), My KPIs vs. Team/Department KPI tabs, achievement progress badges, and timely Company Appraisal banners.",
    goesWrong:
      "Appraisals happen once a year from memory because deliverables live in disconnected docs nobody opens mid-quarter.",
  },
  {
    num: 5,
    shortLabel: "Payroll & Payout",
    asking:
      "Do salary scales, allowances, deductions, and attendance all reconcile cleanly before funds move?",
    mustShow:
      "Configurable Salary Scales, Allowances & Deductibles, Bulk/Single Payroll creation, Express Pay disbursement, and an itemized A4 PDF payslip for every employee.",
    goesWrong:
      "Manual spreadsheet formulas break silently—causing wrong net pay, delayed salaries, and dozens of private HR support tickets.",
  },
];

export default function LifecycleStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = lifecycleSteps[activeIndex];

  return (
    <div className="w-full rounded-[20px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[18px] sm:p-[24px] flex flex-col gap-[20px]">
      {/* 5-Tab Stepper Header */}
      <div className="flex flex-wrap items-center gap-[8px]">
        {lifecycleSteps.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex items-center gap-[7px] px-[12px] py-[6px] rounded-full text-[13px] font-geist transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#0f172a] text-white shadow-xs"
                  : "bg-[#faf9f5] text-[#57534e] border border-[rgba(120,119,116,0.22)] hover:text-[#0f172a] hover:border-[#0f172a]/35"
              }`}
            >
              <span
                className={`size-[17px] rounded-full inline-flex items-center justify-center text-[10px] font-semibold ${
                  isActive
                    ? "bg-white text-[#0f172a]"
                    : "bg-[#78716c]/15 text-[#57534e]"
                }`}
              >
                {step.num}
              </span>
              <span className="whitespace-nowrap">{step.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* 3-Row Operational Diagnostic Card (MasteryHive Pattern) */}
      <div className="rounded-[14px] bg-[#faf9f5] border border-[rgba(120,119,116,0.22)] divide-y divide-[#e7e5e4] overflow-hidden">
        <div className="p-[16px] sm:p-[20px] grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-6 items-baseline">
          <span className="font-geist text-[12px] uppercase tracking-[0.06em] text-[#78716c] font-medium">
            What the user is asking
          </span>
          <p className="text-[15px] leading-[1.55] text-[#0f172a] font-medium">
            {current.asking}
          </p>
        </div>

        <div className="p-[16px] sm:p-[20px] grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-6 items-baseline">
          <span className="font-geist text-[12px] uppercase tracking-[0.06em] text-[#78716c] font-medium">
            What the UI has to show
          </span>
          <p className="text-[15px] leading-[1.55] text-[#57534e]">
            {current.mustShow}
          </p>
        </div>

        <div className="p-[16px] sm:p-[20px] bg-[#fff8eb] grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-6 items-baseline">
          <span className="font-geist text-[12px] uppercase tracking-[0.06em] text-[#b45309] font-semibold">
            What goes wrong quietly
          </span>
          <p className="text-[15px] leading-[1.55] text-[#92400e]">
            {current.goesWrong}
          </p>
        </div>
      </div>

      {/* Prev / Next Controls */}
      <div className="flex items-center justify-between pt-1">
        <span className="font-geist text-[12px] text-[#78716c]">
          Stage {activeIndex + 1} of {lifecycleSteps.length}
        </span>
        <div className="flex items-center gap-[8px]">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            className="px-[12px] py-[6px] rounded-[8px] text-[13px] font-geist bg-[#faf9f5] border border-[rgba(120,119,116,0.28)] text-[#0f172a] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white transition-colors cursor-pointer"
          >
            ← Previous
          </button>
          <button
            type="button"
            disabled={activeIndex === lifecycleSteps.length - 1}
            onClick={() =>
              setActiveIndex((i) => Math.min(lifecycleSteps.length - 1, i + 1))
            }
            className="px-[12px] py-[6px] rounded-[8px] text-[13px] font-geist bg-[#0f172a] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#1e293b] transition-colors cursor-pointer"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
