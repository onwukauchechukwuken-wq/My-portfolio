"use client";

import { useState } from "react";

const kpiStages = [
  {
    id: 0,
    label: "1. Set Evaluation Period",
    role: "HR Admin",
    problem:
      "When performance targets have no fixed window, KPIs turn into stale wishlists that nobody updates until December.",
    solution:
      "Admins open time-boxed evaluation periods (e.g., April – May 2025) under KPI Management → Edit Evaluation Period, automatically scoping every employee's active deliverables and triggering a 3-day Company Appraisal countdown banner.",
    artifact: "Evaluation Window: April – May 2025 · 5 Active KPIs · Appraisal opens in 3 days",
  },
  {
    id: 1,
    label: "2. My KPIs vs. Department KPIs",
    role: "Unit Head & Employee",
    problem:
      "Unit Heads like Maria wear two hats—they own personal deliverables AND oversee their department's KPIs. Mixing both in one list makes it unclear what she has to deliver vs. what she has to review.",
    solution:
      "A clean segmented toggle inside KPI Management switches between My KPIs and Team/Department KPI without leaving the evaluation period, keeping personal achievement badges (45%) separate from team oversight.",
    artifact: "View Switcher: [My KPIs] · Team/Department KPI · + Add KPI",
  },
  {
    id: 2,
    label: "3. Not Appraised vs. Appraised",
    role: "HR Admin · KPI Evaluation",
    problem:
      "During company-wide reviews, HR struggles to see which departments have finished scoring and which managers are stalling.",
    solution:
      "We split Admin KPI Management into explicit Not Appraised KPI and Appraised KPIs states—each showing the Extent of Achievement score badge and evaluator comments before locking the cycle.",
    artifact: "Admin Queue: Not Appraised (12 pending) → Score & Comment → Appraised KPIs",
  },
  {
    id: 3,
    label: "4. Score & Close Cycle",
    role: "HR Admin & Employee",
    problem:
      "Employees rarely see how their final appraisal score was computed from individual deliverables.",
    solution:
      "Every KPI card links to a structured KPI Details view where deliverable completion, manager feedback, and final achievement percentage sit together as one permanent record.",
    artifact: "Final Record: Deliverables Logged · Evaluator Note · Achievement Score Saved",
  },
];

export function KpiEvaluationFlow() {
  const [active, setActive] = useState(0);
  const current = kpiStages[active];

  return (
    <div className="w-full flex flex-col gap-[24px]">
      {/* Real KPI Management Screen */}
      <div className="rounded-[20px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[12px] sm:p-[20px]">
        <div className="rounded-[14px] overflow-hidden border border-black/10 bg-white shadow-[0_20px_44px_-24px_rgba(15,23,42,0.22)]">
          <img
            src="/assets/heckerpeople/emp-kpi.png"
            alt="HeckerPeople KPI Management showing Company Appraisal banner, Evaluation Period switcher, and active KPI cards"
            loading="lazy"
            decoding="async"
            className="w-full h-auto block"
          />
        </div>
      </div>

      {/* Interactive 4-Stage Admin & Employee KPI Evaluation Design Thinking */}
      <div className="rounded-[20px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[18px] sm:p-[24px] flex flex-col gap-[18px]">
        <div className="flex flex-wrap items-center gap-[8px]">
          {kpiStages.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActive(idx)}
              className={`px-[12px] py-[6px] rounded-full font-geist text-[13px] transition-all cursor-pointer ${
                active === idx
                  ? "bg-[#0f172a] text-white shadow-xs"
                  : "bg-[#faf9f5] text-[#57534e] border border-[rgba(120,119,116,0.22)] hover:text-[#0f172a]"
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>

        <div className="rounded-[14px] bg-[#faf9f5] border border-[rgba(120,119,116,0.22)] divide-y divide-[#e7e5e4] overflow-hidden">
          <div className="px-[18px] py-[12px] flex items-center justify-between gap-2 bg-white/70">
            <span className="px-[10px] py-[3px] rounded-full bg-[#e0f2fe] text-[#0369a1] font-geist text-[11px] font-semibold">
              {current.role}
            </span>
            <span className="font-geist text-[12px] text-[#78716c]">
              {current.artifact}
            </span>
          </div>

          <div className="p-[18px] grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-6 items-baseline">
            <span className="font-geist text-[12px] uppercase tracking-[0.06em] text-[#78716c] font-medium">
              The tension
            </span>
            <p className="text-[15px] leading-[1.55] text-[#57534e]">
              {current.problem}
            </p>
          </div>

          <div className="p-[18px] grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-6 items-baseline">
            <span className="font-geist text-[12px] uppercase tracking-[0.06em] text-[#005FAD] font-semibold">
              Design decision
            </span>
            <p className="text-[15px] leading-[1.55] text-[#0f172a]">
              {current.solution}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ApprovalConflictFlow() {
  const [mode, setMode] = useState<"naive" | "guarded">("guarded");

  return (
    <div className="w-full rounded-[20px] bg-[#f0ede7] border border-[rgba(120,119,116,0.35)] p-[18px] sm:p-[24px] flex flex-col gap-[18px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-[4px] p-[4px] rounded-full bg-[#faf9f5] border border-[rgba(120,119,116,0.25)]">
          <button
            type="button"
            onClick={() => setMode("naive")}
            className={`px-[12px] py-[5px] rounded-full font-geist text-[12.5px] transition-all cursor-pointer ${
              mode === "naive"
                ? "bg-[#0f172a] text-white"
                : "text-[#57534e] hover:text-[#0f172a]"
            }`}
          >
            Without conflict checks
          </button>
          <button
            type="button"
            onClick={() => setMode("guarded")}
            className={`px-[12px] py-[5px] rounded-full font-geist text-[12.5px] transition-all cursor-pointer ${
              mode === "guarded"
                ? "bg-[#0f172a] text-white"
                : "text-[#57534e] hover:text-[#0f172a]"
            }`}
          >
            HeckerPeople conflict flow
          </button>
        </div>

        <span className="font-geist text-[12px] text-[#78716c]">
          Admin · Attendance → Conflicting Requests
        </span>
      </div>

      {/* Simulated Overlapping Department Requests */}
      <div className="rounded-[14px] bg-[#faf9f5] border border-[rgba(120,119,116,0.22)] overflow-hidden">
        <div className="px-[18px] py-[13px] border-b border-[#e7e5e4] flex flex-wrap items-center justify-between gap-2 bg-white">
          <span className="text-[14px] font-semibold text-[#0f172a]">
            Product Design Unit · Week of 7–11 April 2025
          </span>
          {mode === "guarded" ? (
            <span className="px-[10px] py-[3px] rounded-full bg-[#fff8eb] border border-[#fde68a] text-[#b45309] font-geist text-[11px] font-semibold">
              Overlap detected · 2 of 3 designers away
            </span>
          ) : (
            <span className="px-[10px] py-[3px] rounded-full bg-[#f0ede7] text-[#78716c] font-geist text-[11px]">
              2 Pending Requests
            </span>
          )}
        </div>

        <div className="divide-y divide-[#e7e5e4]">
          <div className="px-[18px] py-[14px] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[14px] font-medium text-[#0f172a]">
                Maria Afolabi · Medical Exemption
              </span>
              <span className="text-[13px] text-[#57534e]">
                Tue, 8 Apr – Wed, 9 Apr (2 working days) · Level 1 Approved (Unit Head)
              </span>
            </div>
            <span className="px-[10px] py-[3px] rounded-full bg-[#e7f8ee] text-[#15803d] font-geist text-[11px] font-medium">
              Priority · Medical
            </span>
          </div>

          <div className="px-[18px] py-[14px] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[14px] font-medium text-[#0f172a]">
                Tunde Bakare · Annual Leave (PTO)
              </span>
              <span className="text-[13px] text-[#57534e]">
                Mon, 7 Apr – Fri, 11 Apr (5 working days) · Awaiting Level 2 (HR Admin)
              </span>
            </div>
            <span className="px-[10px] py-[3px] rounded-full bg-[#fff8eb] text-[#b45309] font-geist text-[11px] font-medium">
              Overlaps 8–9 Apr
            </span>
          </div>
        </div>

        {/* Bottom Outcome Strip */}
        <div
          className={`px-[18px] py-[14px] border-t border-[#e7e5e4] text-[14px] leading-[1.55] ${
            mode === "guarded"
              ? "bg-[#f0f9ff] text-[#0f172a]"
              : "bg-[#fef2f2] text-[#991b1b]"
          }`}
        >
          {mode === "guarded" ? (
            <p>
              <strong className="font-semibold">Why we designed this:</strong>{" "}
              Instead of a blind &ldquo;Approve All&rdquo; button, Admin
              Attendance surfaces overlapping dates and shows where each request
              sits in the company&apos;s configured approval chain—so HR can
              approve Maria&apos;s medical exemption immediately and coordinate
              coverage before signing off Tunde&apos;s PTO.
            </p>
          ) : (
            <p>
              <strong className="font-semibold">What breaks silently:</strong>{" "}
              When HR approves requests row-by-row without department overlap
              context, two-thirds of a unit disappears mid-sprint—and the team
              only discovers the gap on Tuesday morning.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
