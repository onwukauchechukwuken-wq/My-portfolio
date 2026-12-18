"use client";

import { useRef, useState } from "react";

const salaryFlowSteps = [
  {
    id: 0,
    label: "1. Lock Pay Rules",
    actor: "HR Admin · Configurations",
    title: "Define Salary Scale, Allowances & Deductibles before the run",
    description:
      "Instead of letting payroll officers edit formulas inside a live run, salary scales, housing/transport allowances, and statutory deductions (PAYE, pension) are configured once under Salary Management → Configurations.",
    decision:
      "Design decision: Separating rule configuration from monthly execution prevents accidental one-off edits from corrupting next month's payroll.",
    preview: [
      { label: "Basic Salary (Grade L4)", value: "₦245,000.00", tone: "neutral" },
      { label: "Housing + Transport Allowance", value: "+ ₦95,000.00", tone: "positive" },
      { label: "PAYE Tax + Pension Deductible", value: "− ₦39,984.36", tone: "negative" },
    ],
  },
  {
    id: 1,
    label: "2. Generate Bulk Payroll",
    actor: "HR Admin · Bulk Create",
    title: "Select pay period, pull verified attendance, and preview exceptions",
    description:
      "When HR starts the April 2025 bulk payroll flow, the system pulls approved exemptions, PTO, and biometric attendance automatically—flagging any unresolved absence before totals are finalized.",
    decision:
      "Design decision: Surfacing missing-punch exceptions inside step 2 of the stepper stops silent salary deductions before money leaves the account.",
    preview: [
      { label: "Pay Period", value: "Mar 28 – Apr 28, 2025", tone: "neutral" },
      { label: "Maria Afolabi · 8–9 Apr", value: "Medical Exemption (Paid)", tone: "positive" },
      { label: "Unresolved Attendance Flags", value: "0 Blocking Issues", tone: "positive" },
    ],
  },
  {
    id: 2,
    label: "3. Review Breakdown & Express Pay",
    actor: "Finance / Admin · Express Pay",
    title: "Inspect line-item breakdown and trigger payout directly",
    description:
      "Admins inspect the itemized Payroll Breakdown for each employee, confirm net disbursement totals in a pre-commit verification modal, and execute payment via Express Pay—no CSV export/re-upload gap.",
    decision:
      "Design decision: Requiring a line-item breakdown check before Express Pay gives finance a verifiable audit snapshot tied to the exact batch ID.",
    preview: [
      { label: "Batch Reference", value: "LV-2025-0710-0012", tone: "neutral" },
      { label: "Maria Afolabi · Net Pay", value: "₦300,015.64", tone: "positive" },
      { label: "Disbursement Rail", value: "Express Pay · Verified", tone: "positive" },
    ],
  },
  {
    id: 3,
    label: "4. Employee A4 Payslip",
    actor: "Employee · Salary History",
    title: "Instant visibility and branded A4 PDF payslip on payday",
    description:
      "As soon as the batch settles as Paid, Maria's Salary History updates automatically—filterable by Date Paid, Status, or Pay Period—with a one-click Download Payslip button and clear success/error feedback.",
    decision:
      "Design decision: Showing the exact same breakdown on the employee's A4 payslip eliminates the monthly wave of private HR emails asking how net pay was calculated.",
    preview: [
      { label: "Payment Status", value: "Paid · 28 Apr 2025", tone: "positive" },
      { label: "Total Paid (Net Income)", value: "₦300,015.64", tone: "neutral" },
      { label: "Document Output", value: "Branded A4 PDF Ready", tone: "positive" },
    ],
  },
];

const brandSlides = [
  {
    src: "/assets/heckerpeople/brand-01.png",
    alt: "HeckerPeople Brand Guidelines — Identity & System Cover",
  },
  {
    src: "/assets/heckerpeople/website-hero.png",
    alt: "HeckerPeople SaaS Marketing Website & Conversion Showcase",
  },
  {
    src: "/assets/heckerpeople/emp-dashboard.png",
    alt: "HeckerPeople Employee Self-Service Design System in Action",
  },
  {
    src: "/assets/heckerpeople/emp-kpi.png",
    alt: "HeckerPeople KPI Management & Appraisal Components",
  },
];

export function PayrollLifecycleSwitcher() {
  const [active, setActive] = useState(0);
  const stage = salaryFlowSteps[active];

  return (
    <div className="w-full rounded-[20px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[18px] sm:p-[24px] flex flex-col gap-[20px]">
      <div className="flex flex-wrap items-center gap-[8px]">
        {salaryFlowSteps.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(idx)}
            className={`px-[12px] py-[6px] rounded-full font-geist text-[13px] transition-all cursor-pointer ${
              active === idx
                ? "bg-[#0f172a] text-white shadow-xs"
                : "bg-[#faf9f5] text-[#57534e] border border-[rgba(120,119,116,0.22)] hover:text-[#0f172a]"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="rounded-[14px] bg-[#faf9f5] border border-[rgba(120,119,116,0.22)] p-[20px] sm:p-[24px] flex flex-col gap-[16px]">
        <div className="flex items-center justify-between gap-2">
          <span className="px-[10px] py-[3px] rounded-full bg-[#e0f2fe] text-[#0369a1] font-geist text-[11px] font-semibold">
            {stage.actor}
          </span>
          <span className="font-geist text-[12px] text-[#78716c]">
            Step {active + 1} of {salaryFlowSteps.length}
          </span>
        </div>

        <h3 className="font-editorial text-[22px] sm:text-[24px] leading-[1.25] text-[#0f172a]">
          {stage.title}
        </h3>
        <p className="text-[15px] leading-[1.6] text-[#57534e]">
          {stage.description}
        </p>

        {/* Concrete April 2025 Maria Afolabi Pay Run Ledger */}
        <div className="rounded-[12px] bg-white border border-[rgba(120,119,116,0.2)] divide-y divide-[#e7e5e4]">
          {stage.preview.map((row) => (
            <div
              key={row.label}
              className="px-[14px] py-[11px] flex items-center justify-between gap-4 text-[13px]"
            >
              <span className="text-[#57534e]">{row.label}</span>
              <span
                className={`font-geist font-medium ${
                  row.tone === "positive"
                    ? "text-[#15803d]"
                    : row.tone === "negative"
                      ? "text-[#b91c1c]"
                      : "text-[#0f172a]"
                }`}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {/* Design Thinking Note */}
        <p className="text-[13px] leading-[1.55] text-[#0f172a]/85 bg-[#f0ede7]/70 rounded-[10px] px-[14px] py-[10px]">
          {stage.decision}
        </p>
      </div>

      <div className="flex items-center justify-end gap-[8px]">
        <button
          type="button"
          disabled={active === 0}
          onClick={() => setActive((i) => Math.max(0, i - 1))}
          className="px-[12px] py-[6px] rounded-[8px] text-[13px] font-geist bg-[#faf9f5] border border-[rgba(120,119,116,0.28)] text-[#0f172a] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white transition-colors cursor-pointer"
        >
          ← Previous
        </button>
        <button
          type="button"
          disabled={active === salaryFlowSteps.length - 1}
          onClick={() => setActive((i) => Math.min(salaryFlowSteps.length - 1, i + 1))}
          className="px-[12px] py-[6px] rounded-[8px] text-[13px] font-geist bg-[#0f172a] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#1e293b] transition-colors cursor-pointer"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export function HeckerPeopleBrandCarousel() {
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
      {/* Header + Prev/Next Controls (Matches HandyNaija BrandGuidelinesCarousel) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-[12px] max-w-[774px]">
          <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
            Design System, Brand &amp; Website
          </h2>
          <p className="text-[16px] leading-[1.5] text-[#57534e]">
            To keep 15 Admin modules, Employee Self-Service, and the public SaaS
            site cohesive across three designers, we built a shared component
            library (108 icons, tables, datepickers, badges, and steppers) and
            carried HeckerPeople&apos;s cyan-and-blue identity into brand
            guidelines and marketing pages.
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
              className="size-full object-cover object-top block"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
