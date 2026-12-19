import type { Metadata } from "next";
import Link from "next/link";
import CaseStudyContents from "@/components/CaseStudyContents";
import DashboardHotspots from "@/components/heckerpeople/DashboardHotspots";
import LifecycleStepper from "@/components/heckerpeople/LifecycleStepper";
import AdminEmployeeCompare from "@/components/heckerpeople/AdminEmployeeCompare";
import AttendanceExplorer from "@/components/heckerpeople/AttendanceExplorer";
// import { HeckerPeopleBrandCarousel } from "@/components/heckerpeople/PayrollAndSystemShowcase";
import DesktopChapterVideoPlayer from "@/components/heckerpeople/DesktopChapterVideoPlayer";
import MoreCaseStudies from "@/components/MoreCaseStudies";

export const metadata: Metadata = {
  title: "HeckerPeople Case Study",
  description:
    "Unifying enterprise HR, biometric attendance, KPI appraisals, and payroll into one dual-experience HRMS for African teams at Heckerbella Ltd.",
  openGraph: {
    title: "HeckerPeople Case Study — Uchechukwu Onwuka",
    description:
      "Unifying enterprise HR, biometric attendance, KPI appraisals, and payroll into one dual-experience HRMS for African teams at Heckerbella Ltd.",
    url: "https://ucheonwuka.site/case-studies/heckerpeople",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "HeckerPeople Case Study — Uchechukwu Onwuka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HeckerPeople Case Study — Uchechukwu Onwuka",
    description:
      "Unifying enterprise HR, biometric attendance, KPI appraisals, and payroll into one dual-experience HRMS for African teams at Heckerbella Ltd.",
    images: ["/opengraph-image.png"],
  },
};

const problemPillars = [
  {
    lead: "Scattered employee records.",
    body: "Personal info, next-of-kin forms, medical details, and educational certificates lived across spreadsheets and email attachments—making every audit or onboarding update a manual hunt.",
  },
  {
    lead: "Manual attendance and buddy-punching.",
    body: "Paper sign-in registers and disconnected biometric hardware forced HR to reconcile attendance by hand at month-end, often discovering missing clock-ins only after salaries were calculated.",
  },
  {
    lead: "Opaque approvals and payroll errors.",
    body: "Leave and exemption approvals happened over informal messages with no chain of custody, causing approved time off to clash with shifts or silently trigger salary deductions.",
  },
  {
    lead: "Disconnected appraisals.",
    body: "KPIs sat in static documents untouched until annual reviews, leaving unit heads without a live view of department progress and employees unsure where they stood mid-cycle.",
  },
];

const learnings = [
  "Role density is a product decision, not a permission toggle. Giving employees the same 15-module sidebar as HR admins—just with disabled actions—would have drowned everyday tasks. Splitting the mental model into 4 focused employee destinations vs. 15 admin modules kept both sides fast.",
  "Attendance is really a payroll interface. Every color-coded day on the calendar (Present, Exemption, Leave, Nigerian Public Holiday, Absent) directly governs monthly pay. Making those rules explicit in the UI prevents month-end disputes.",
  "Approvals need context, not just buttons. Surfacing overlapping department requests and configured approval levels before an admin clicks approve prevents silent staffing gaps.",
  "Design systems pay off fastest in enterprise tables and states. Standardizing approval badges, payment statuses, datepickers, arrow steppers, and swappable menus across 100+ screens let our three-person design team move quickly without visual drift.",
];

const heckerPeopleToc = [
  { id: "overview", label: "Overview" },
  { id: "at-a-glance", label: "At a Glance" },
  { id: "one-screen", label: "One Screen to Start" },
  { id: "the-problem", label: "The Problem" },
  { id: "lifecycle", label: "The HR Lifecycle" },
  { id: "admin-vs-employee", label: "Admin vs. Employee" },
  { id: "attendance", label: "Attendance & Leave" },
  { id: "approvals", label: "Conflicting Requests" },
  { id: "payroll", label: "Bulk Payroll" },
  { id: "kpi-evaluation", label: "Company Appraisal" },
  { id: "what-i-learned", label: "What I Learned" },
];

export default function HeckerPeopleCaseStudyPage() {
  return (
    <div className="w-full pt-[44px] md:pt-[64px] pb-[72px]">
      {/* Auto-hidden MasteryHive-style floating Contents rail */}
      <CaseStudyContents items={heckerPeopleToc} />

      {/* Centered Editorial Case Study Container (680px prose + 980px visual stages) */}
      <article className="max-w-[980px] mx-auto px-5 sm:px-8 flex flex-col gap-[88px] md:gap-[112px]">
          {/* 1. Overview / Hero */}
          <section id="overview" className="scroll-mt-[110px] flex flex-col gap-[36px]">
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[28px]">
              <Link
                href="/#work"
                className="inline-flex items-center gap-[6px] text-[14px] text-[#57534e] hover:text-[#0f172a] transition-colors w-fit"
              >
                <span aria-hidden="true">←</span>
                <span>Back to Work</span>
              </Link>

              <div className="flex flex-col gap-[16px]">
                <div className="flex flex-col gap-[8px]">
                  <h1 className="font-editorial text-[38px] sm:text-[46px] leading-[1.15] text-[#0f172a] font-medium">
                    HeckerPeople
                  </h1>
                  <p className="text-[17px] leading-[1.5] text-[#57534e]">
                    Unifying enterprise HR, biometric attendance, and payroll into one
                    self-serve platform
                  </p>
                </div>

                <p className="text-[16px] leading-[1.65] text-[#57534e]">
                  Growing companies often run attendance, leave approvals,
                  appraisals, and payroll across disconnected tools. At
                  Heckerbella Ltd., I collaborated with Turi and Runo Eigbe to
                  design HeckerPeople—a dual-experience HRMS connecting HR
                  administrators and everyday employees in one clear, self-serve
                  system.
                </p>
              </div>

              {/* Metadata Rows (Centered 680px prose column) */}
              <div className="w-full flex flex-col">
              <div className="py-[20px] grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 sm:gap-8 items-center">
                <span className="text-[14px] text-[#78716c]">Role</span>
                <span className="text-[15px] sm:text-[16px] text-[#0f172a] leading-[1.45]">
                  Product Designer · Enterprise UX · Design Systems · Prototyping
                </span>
              </div>
              <div className="border-t border-[#e7e5e4] py-[20px] grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-3 sm:gap-8 items-center">
                <span className="text-[14px] text-[#78716c]">Team</span>
                <div className="flex flex-wrap items-center gap-x-[36px] gap-y-[14px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="size-[34px] rounded-full bg-[#06B6E9] text-white font-geist text-[12px] font-semibold grid place-items-center shrink-0">
                      TO
                    </span>
                    <div className="flex flex-col leading-[1.3]">
                      <span className="text-[14px] font-medium text-[#0f172a]">
                        Turi
                      </span>
                      <span className="text-[12px] text-[#78716c]">
                        Lead Product Designer
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-[10px]">
                    <img
                      src="/assets/about/portrait-uche.jpg"
                      alt="Uche Onwuka"
                      className="size-[34px] rounded-full object-cover object-top shrink-0 border border-black/10"
                    />
                    <div className="flex flex-col leading-[1.3]">
                      <span className="text-[14px] font-medium text-[#0f172a]">
                        Uche Onwuka
                      </span>
                      <span className="text-[12px] text-[#78716c]">
                        Product Designer
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-[10px]">
                    <span className="size-[34px] rounded-full bg-[#e11d48] text-white font-geist text-[12px] font-semibold grid place-items-center shrink-0">
                      RE
                    </span>
                    <div className="flex flex-col leading-[1.3]">
                      <span className="text-[14px] font-medium text-[#0f172a]">
                        Runo Eigbe
                      </span>
                      <span className="text-[12px] text-[#78716c]">
                        Product Designer
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t border-[#e7e5e4] py-[20px] grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 sm:gap-8 items-center">
                <span className="text-[14px] text-[#78716c]">Timeline</span>
                <span className="text-[15px] sm:text-[16px] text-[#0f172a]">
                  2025
                </span>
              </div>
              </div>
            </div>

            {/* Hero Showcase Graphic (Wide 980px Centered Stage) */}
            <div className="w-full rounded-[24px] overflow-hidden border border-[rgba(120,119,116,0.22)] bg-[#f0ede7]">
              <img
                src="/assets/heckerpeople/hero-banner.png"
                alt="HeckerPeople Employee Dashboard hero showcase"
                fetchPriority="high"
                className="w-full h-auto block"
              />
            </div>

            {/* Opening Editorial Narrative (Centered 680px Reading Column) */}
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[18px] text-[16px] leading-[1.7] text-[#57534e] pt-[8px]">
              <p>
                Every growing company keeps two versions of its workforce. One
                lives with HR: employee files, leave requests, KPI sheets, and
                payroll spreadsheets. The other lives in the office every day:
                who actually clocked in, who took a medical day, who delivered
                on their targets, and who is waiting on a payslip. Running HR is
                keeping those two versions in sync—and catching every gap before
                payday.
              </p>
              <p>
                Here’s one day, from the product’s own calendar. On Tuesday, 8
                April, Maria Afolabi doesn’t clock in at the biometric terminal.
                To a raw attendance log, she’s absent. In reality, she has an
                approved two-day medical exemption. Same employee, same Tuesday.
                Without the two systems talking, payroll sees a missing punch
                and quietly docks her pay.
              </p>
              <p>
                Here’s a whole month, across an entire company. Twenty working
                days, two Nigerian public holidays—Good Friday and Easter
                Monday—biometric logs sitting on an office device, overlapping
                leave requests waiting on two levels of approval, and an
                appraisal window opening in three days. By the time HR runs bulk
                payroll for April, one un-synced terminal or one unlogged
                WhatsApp approval turns into dozens of private messages asking
                why net pay looks wrong.
              </p>
              <p>
                And when employees just want a simple answer—
                <em>Was my leave approved? Where is my April payslip?</em>—they
                shouldn’t have to dig through a 15-module admin portal or email
                HR to find out.
              </p>
              <p>
                One day, one month, and one payday lead to the same question,
                and it’s the one this case study is about:{" "}
                <strong className="text-[#0f172a] font-semibold">
                  how do you give HR full operational control across attendance,
                  KPIs, and payroll—without burying everyday employees in admin
                  complexity?
                </strong>
              </p>
              <p>
                HeckerPeople is Heckerbella Ltd.’s human resources management
                system built for African teams, spanning a full HR admin portal
                and a focused employee self-service workspace. I worked as a
                product designer alongside Turi and Runo Eigbe to shape the core
                workflows, design system, and product experience end to end.
              </p>
            </div>
          </section>

          {/* 2. At a Glance + Quick-Jump Strip */}
          <section
            id="at-a-glance"
            className="scroll-mt-[110px] w-full max-w-[680px] mx-auto flex flex-col gap-[24px]"
          >
            <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
              At a Glance
            </h2>

            <div className="flex flex-col gap-[18px] text-[15px] sm:text-[16px] leading-[1.65] text-[#57534e]">
              <p>
                <strong className="text-[#0f172a] font-semibold">
                  My role.
                </strong>{" "}
                Collaborated across the product surface with Turi and Runo
                Eigbe—shaping Employee Self-Service flows, HR Admin operations,
                the shared component library, and the SaaS marketing site.
              </p>
              <p>
                <strong className="text-[#0f172a] font-semibold">
                  The principle.
                </strong>{" "}
                Give HR admins full operational depth across 15 structured
                modules, while giving everyday employees a calm 4-module
                workspace where attendance, leave, KPIs, and payslips are always
                one click away.
              </p>
              <p>
                <strong className="text-[#0f172a] font-semibold">
                  What we designed.
                </strong>{" "}
                End-to-end web flows for both Admin and Employee roles
                (attendance, conflicting requests, bulk payroll, and company
                appraisals), a tokenized design system, brand guidelines, and
                marketing pages.
              </p>
            </div>

            {/* Quick-Jump Strip (MasteryHive Pattern) */}
            <div className="flex flex-wrap items-center gap-[8px] pt-2">
              <span className="font-geist text-[12px] uppercase tracking-[0.06em] text-[#78716c] mr-1">
                Jump to:
              </span>
              {[
                { href: "#admin-vs-employee", label: "Admin vs. Employee" },
                { href: "#attendance", label: "Attendance & Leave" },
                { href: "#approvals", label: "Conflicting Requests" },
                { href: "#payroll", label: "Bulk Payroll" },
                { href: "#kpi-evaluation", label: "Company Appraisal" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-[12px] py-[5px] rounded-full bg-[#f0ede7] border border-[rgba(120,119,116,0.28)] font-geist text-[12px] text-[#0f172a] hover:bg-[#e5e1d8] transition-colors"
                >
                  {item.label} ↓
                </a>
              ))}
            </div>
          </section>

          {/* 3. One Screen to Start (Annotated Dashboard) */}
          <section
            id="one-screen"
            className="scroll-mt-[110px] flex flex-col gap-[28px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                One Screen to Start
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#57534e]">
                Before diving into every workflow, the Employee Dashboard shows
                the design philosophy in one frame: surface what needs attention
                this week, pair biometric attendance with live request status,
                and make payslips self-serve. Hover or tap each marker to inspect.
              </p>
            </div>

            <DashboardHotspots />
          </section>

          {/* 4. The Problem */}
          <section
            id="the-problem"
            className="scroll-mt-[110px] flex flex-col gap-[28px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                The Problem
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#57534e]">
                Across Nigerian and African mid-market companies, HR teams often
                run payroll, attendance, leave requests, and appraisals across
                four disconnected tools. Every month-end becomes a manual
                reconciliation exercise.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
              {problemPillars.map((item) => (
                <div
                  key={item.lead}
                  className="rounded-[16px] bg-[#f0ede7]/70 border border-[rgba(120,119,116,0.28)] p-[20px] flex flex-col gap-[6px]"
                >
                  <p className="text-[15px] leading-[1.6] text-[#57534e]">
                    <strong className="text-[#0f172a] font-semibold">
                      {item.lead}
                    </strong>{" "}
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. The HR Lifecycle (MasteryHive "What goes wrong quietly" Stepper) */}
          <section
            id="lifecycle"
            className="scroll-mt-[110px] flex flex-col gap-[28px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Mapping What Goes Wrong Quietly
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#57534e]">
                Rather than designing isolated HR screens, we mapped the five
                connected stages of every employee&apos;s monthly cycle—asking at
                each stage what breaks silently if the interface doesn&apos;t
                enforce clarity.
              </p>
            </div>

            <LifecycleStepper />
          </section>

          {/* 6. One Platform, Two Experiences (Barrel AI Split Comparison) */}
          <section
            id="admin-vs-employee"
            className="scroll-mt-[110px] flex flex-col gap-[28px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                One Platform, Two Experiences
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#57534e]">
                Compare the exact same Attendance screen across both roles. HR
                Admins see a 15-module sidebar, company-wide clock-in counts,
                reports, and employee filters—while Employees see a focused
                4-module sidebar, their personal clock-in/out calendar, and a
                one-click Leave/Exemption action.
              </p>
            </div>

            <AdminEmployeeCompare />
          </section>

          {/* 7. Attendance, Leave & Exemptions */}
          <section
            id="attendance"
            className="scroll-mt-[110px] flex flex-col gap-[28px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Attendance, Leave &amp; Exemptions
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#57534e]">
                Attendance is where physical work meets payroll math. We
                designed a scannable work-week and monthly calendar with status
                filter pills, a live{" "}
                <strong className="text-[#0f172a] font-medium">
                  My Applications
                </strong>{" "}
                counter, and guided Leave/Exemption request overlays—paired on
                the Admin side with conflicting-request resolution.
              </p>
            </div>

            <AttendanceExplorer />
          </section>

          {/* 8. Settling Conflicting Requests (Single Continuous Admin Flow) */}
          <section
            id="approvals"
            className="scroll-mt-[110px] flex flex-col gap-[28px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Resolving Conflicting Requests
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#57534e]">
                Approving leave in isolation is one of the quietest ways teams
                lose coverage. Inside{" "}
                <strong className="text-[#0f172a] font-medium">
                  Admin → Attendance → Requests
                </strong>
                , this single flow shows how an HR admin spots an overlap,
                inspects the conflicting dates side-by-side, and settles the
                request with immediate feedback.
              </p>
            </div>

            <DesktopChapterVideoPlayer
              videoSrc="/videos/heckerpeople-conflicts.mp4"
              posterSrc="/assets/heckerpeople/poster-conflicts.png"
              posterAlt="HeckerPeople Admin resolving a conflicting leave request"
              durationSec={15}
              steps={[
                {
                  id: 0,
                  label: "Pending requests",
                  startTime: 0,
                  description:
                    "From the employee's Attendance Requests view, HR reviews incoming leave and exemption submissions with clear Approve and Deny actions.",
                },
                {
                  id: 1,
                  label: "Conflicting request alert",
                  startTime: 5,
                  description:
                    "When dates collide with another request, the Conflicting Requests modal surfaces the overlapping dates and details before any approval is finalized.",
                },
                {
                  id: 2,
                  label: "Decision & confirmation",
                  startTime: 10,
                  description:
                    "The admin settles the conflict in one step and receives immediate confirmation feedback as the request status updates.",
                },
              ]}
            />
          </section>

          {/* 9. Salary Module Flow (Single Continuous Admin Bulk Payroll Flow) */}
          <section
            id="payroll"
            className="scroll-mt-[110px] flex flex-col gap-[28px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Creating &amp; Verifying Bulk Payroll
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#57534e]">
                Instead of treating payroll as a single risky &ldquo;Run&rdquo;
                button, we designed{" "}
                <strong className="text-[#0f172a] font-medium">
                  Admin → Salary Management → Bulk Payroll
                </strong>{" "}
                as one guided flow—from the salary table through bulk batch
                creation to verifying the itemized breakdown before committing.
              </p>
            </div>

            <DesktopChapterVideoPlayer
              videoSrc="/videos/heckerpeople-salary.mp4"
              posterSrc="/assets/heckerpeople/poster-salary.png"
              posterAlt="HeckerPeople Admin Bulk Payroll creation and breakdown flow"
              durationSec={17}
              steps={[
                {
                  id: 0,
                  label: "Salary management table",
                  startTime: 0,
                  description:
                    "From the Salary Management table—showing each employee's department, salary scale, basic pay, and allowances—HR clicks Bulk Create Payroll.",
                },
                {
                  id: 1,
                  label: "Bulk create payroll",
                  startTime: 4,
                  description:
                    "In the Bulk Create Payroll modal, HR picks the pay month and year from dropdowns, enables Pension & PAYE deductions, and generates the batch.",
                },
                {
                  id: 2,
                  label: "Verify payroll breakdown",
                  startTime: 12.5,
                  description:
                    "Before finalizing, HR inspects the company-wide Bulk Payroll Summary to confirm Gross, Pension, PAYE, and Total Net across all 124 active employees.",
                },
              ]}
            />
          </section>

          {/* 10. Company Appraisal Flow (Single Continuous Flow Matching Figma) */}
          <section
            id="kpi-evaluation"
            className="scroll-mt-[110px] flex flex-col gap-[28px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Company Appraisal Flow
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#57534e]">
                Performance reviews stall when objectives, behavioral ratings,
                and training plans live in scattered forms. Inside{" "}
                <strong className="text-[#0f172a] font-medium">
                  KPI Management → Company Appraisal
                </strong>
                , we turned the entire review cycle into one guided step-by-step
                flow—from reviewing objectives and winning attributes to logging
                training needs and submitting the final summary.
              </p>
            </div>

            <DesktopChapterVideoPlayer
              videoSrc="/videos/heckerpeople-kpi.mp4"
              posterSrc="/assets/heckerpeople/poster-kpi.png"
              posterAlt="HeckerPeople Company Appraisal step-by-step flow"
              durationSec={21}
              steps={[
                {
                  id: 0,
                  label: "Review objectives",
                  startTime: 0,
                  description:
                    "Launching Complete Appraisal Form from the active evaluation period opens Review Objectives, where deliverables and achievement progress are scored first.",
                },
                {
                  id: 1,
                  label: "Winning attributes",
                  startTime: 9,
                  description:
                    "Next, the reviewer moves through Winning Attributes—evaluating core competencies across clean, paginated steps without wall-of-form fatigue.",
                },
                {
                  id: 2,
                  label: "Training needs & submit",
                  startTime: 15,
                  description:
                    "Finally, Training Needs are logged and rolled into the Appraisal Summary screen for one clear final review before clicking Submit Appraisal.",
                },
              ]}
            />
          </section>

          {/* 11. Design System, Brand & Website (Hidden for now)
          <section id="design-system" className="scroll-mt-[110px]">
            <HeckerPeopleBrandCarousel />
          </section>
          */}

          {/* 12. What I Learned (Aligned with HandyNaija) */}
          <section
            id="what-i-learned"
            className="scroll-mt-[110px] flex flex-col gap-[56px]"
          >
            <div className="w-full max-w-[680px] mx-auto flex flex-col gap-[18px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                What I Learned
              </h2>
              <ul className="list-disc pl-[22px] flex flex-col gap-[18px] text-[16px] leading-[1.65] text-[#57534e]">
                {learnings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Next Case Studies */}
            <MoreCaseStudies currentSlug="heckerpeople" />
          </section>
      </article>
    </div>
  );
}
