import type { Metadata } from "next";
import Link from "next/link";
import CaseStudySidebar from "@/components/handynaija/CaseStudySidebar";
import SelectProShowcase from "@/components/handynaija/SelectProShowcase";
import MilestoneEscrowPlayer from "@/components/handynaija/MilestoneEscrowPlayer";
import CoreFlowsSwitcher from "@/components/handynaija/CoreFlowsSwitcher";
import BrandGuidelinesCarousel from "@/components/handynaija/BrandGuidelinesCarousel";

export const metadata: Metadata = {
  title: "HandyNaija Case Study",
  description:
    "Turning informal artisan hiring in Nigeria into a trusted milestone escrow marketplace—dual-sided mobile apps, structured scoping, and verified pros.",
  openGraph: {
    title: "HandyNaija Case Study — Uchechukwu Onwuka",
    description:
      "Turning informal artisan hiring in Nigeria into a trusted milestone escrow marketplace—dual-sided mobile apps, structured scoping, and verified pros.",
    url: "https://ucheonwuka.site/case-studies/handynaija",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "HandyNaija Case Study — Uchechukwu Onwuka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HandyNaija Case Study — Uchechukwu Onwuka",
    description:
      "Turning informal artisan hiring in Nigeria into a trusted milestone escrow marketplace—dual-sided mobile apps, structured scoping, and verified pros.",
    images: ["/opengraph-image.png"],
  },
};

const insightGroups = [
  {
    title: "No DIY Skills",
    activeCount: 6,
    description:
      "6 of the respondents do not know how to fix basic home appliances, plumbing, or electrical faults and would rather rely entirely on external artisans. This group is willing to hire help immediately as long as they don't have to troubleshoot or fix issues themselves.",
  },
  {
    title: "Time consuming",
    activeCount: 4,
    description:
      "4 of the respondents know how to handle minor fixes or manage repairs, but simply don't have the time due to demanding work schedules and traffic.",
  },
  {
    title: "Outsource maintenance",
    activeCount: 2,
    description:
      "2 of the respondents already outsource all home maintenance to facility managers or estate handymen. They embrace the idea of an on-demand app to get faster turnaround times and more transparent pricing.",
  },
];

const rejectedPoints = [
  "Browse unvetted directory profiles with vague bios",
  'Free-text chat: "Boss send me your WhatsApp number"',
  "Arbitrary pricing negotiated off-platform via voice notes",
  "Zero scope log or protection if work fails later",
];

const shippedPoints = [
  "Pick category (Electrical, Plumbing, Carpentry, AC Repair)",
  'Answer 2–3 diagnostic prompts + photo ("3rd-floor balcony")',
  "Pin Lekki / Ikeja / Mainland address for accurate dispatch",
  "Match only with verified pros showing upfront starting rates",
];

export default function HandyNaijaCaseStudyPage() {
  return (
    <div className="w-full pt-[56px] md:pt-[76px] pb-[40px]">
      <div className="max-w-[1420px] mx-auto px-6 md:px-10 flex items-start justify-center gap-[44px] xl:gap-[88px] 2xl:gap-[112px]">
        {/* Left Sticky Table of Contents */}
        <CaseStudySidebar />

        {/* Main 1000px Editorial Column */}
        <div className="w-full max-w-[1000px] flex flex-col gap-[88px] md:gap-[112px]">
          {/* 1. Overview / Hero */}
          <section id="overview" className="scroll-mt-[110px] flex flex-col gap-[32px]">
            <div className="flex flex-col gap-[18px] max-w-[882px]">
              <div className="flex flex-col gap-[10px]">
                <h1 className="font-editorial text-[36px] sm:text-[42px] leading-[1.2] text-[#0f172a] font-medium">
                  HandyNaija
                </h1>
                <p className="text-[16px] leading-[1.5] text-[#57534e]">
                  Turning informal artisan hiring into a trusted escrow workflow
                </p>
              </div>
              <p className="text-[16px] leading-[1.55] text-[#57534e]">
                Hiring a home technician in Lagos usually relies on unverified
                referrals, vague pricing, and risky cash deposits. I designed
                HandyNaija from the ground up—creating the customer and artisan
                mobile apps, a structured 3-step booking and escrow flow, and
                the brand identity—to make local home services safe,
                transparent, and dependable.
              </p>
            </div>

            {/* Metadata Table */}
            <div className="w-full flex flex-col">
              <div className="border-t border-[#e7e5e4] py-[22px] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-[100px]">
                <span className="text-[14px] text-[#78716c] w-[60px] shrink-0">
                  Role
                </span>
                <span className="text-[16px] text-[#0f172a] leading-[1.4]">
                  Senior Product Designer (contract) · Product direction ·
                  Design system · AI experience
                </span>
              </div>

              <div className="border-t border-[#e7e5e4] py-[22px] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-[100px]">
                <span className="text-[14px] text-[#78716c] w-[60px] shrink-0">
                  Team
                </span>
                <div className="flex flex-wrap items-center gap-6 sm:gap-[40px]">
                  <div className="flex items-center gap-[10px]">
                    <img
                      src="/assets/about/portrait-uche.jpg"
                      alt="Uche Onwuka"
                      className="size-[32px] rounded-full object-cover object-top shrink-0"
                    />
                    <div className="flex flex-col leading-[1.3]">
                      <span className="text-[14px] font-medium text-[#0f172a]">
                        Uche Onwuka
                      </span>
                      <span className="text-[12px] text-[#57534e]">
                        Product Designer
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-[10px]">
                    <img
                      src="/assets/handynaija/avatar-mine.jpg"
                      alt="Mine Okah"
                      className="size-[32px] rounded-full object-cover shrink-0"
                    />
                    <div className="flex flex-col leading-[1.3]">
                      <span className="text-[14px] font-medium text-[#0f172a]">
                        Mine Okah
                      </span>
                      <span className="text-[12px] text-[#57534e]">
                        Engineering
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#e7e5e4] py-[22px] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-[100px]">
                <span className="text-[14px] text-[#78716c] w-[60px] shrink-0">
                  Timeline
                </span>
                <span className="text-[16px] text-[#0f172a]">
                  June 2026 - Present
                </span>
              </div>
            </div>

            {/* Hero Showcase Graphic */}
            <div className="w-full rounded-[24px] overflow-hidden border border-[rgba(120,119,116,0.25)] bg-[#f0ede7]">
              <img
                src="/assets/Handynaija%20case%20study%20hero%20image.png"
                alt="HandyNaija mobile app screens overview"
                fetchPriority="high"
                className="w-full h-auto block"
              />
            </div>
          </section>

          {/* 2. The Problem: Challenge / Solution / Impact */}
          <section id="the-problem" className="scroll-mt-[110px] flex flex-col gap-[44px]">
            {[
              {
                label: "Challenge",
                body: "Finding reliable artisans in Nigeria is often plagued by safety concerns, hidden fees, and poor service delivery. The goal was to take the complex requirements around identity verification, escrow payments, and on-demand dispatch, and build an experience simple enough for both busy homeowners and non-tech-savvy artisans.",
              },
              {
                label: "Solution",
                body: "A seamless mobile marketplace built around escrow-protected payments, verified artisan profiles (NIN, address, and skill checks), and a simple 3-step booking flow—allowing users to book trusted help in minutes and release funds only when satisfied.",
              },
              {
                label: "Impact",
                body: "Delivered a complete two-sided product system—homeowner app, technician app, structured diagnostic intake, and 3-state escrow checkout—replacing risky off-platform negotiations with verifiable, transparent local service delivery.",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="border-b border-[#e7e5e4] pb-[40px] flex flex-col md:flex-row items-start gap-4 md:gap-[180px]"
              >
                <h2 className="font-editorial text-[24px] leading-[1.2] text-[#0f172a] font-normal w-[130px] shrink-0">
                  {row.label}
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#57534e] flex-1">
                  {row.body}
                </p>
              </div>
            ))}
          </section>

          {/* 3. Gaining Insights */}
          <section
            id="insights"
            className="scroll-mt-[110px] flex flex-col lg:flex-row items-start gap-10 lg:gap-[44px]"
          >
            <div className="flex-1 flex flex-col gap-[16px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Gaining Insights
              </h2>
              <div className="flex flex-col gap-[16px] text-[16px] leading-[1.55] text-[#57534e]">
                <p>
                  I spoke with homeowners across four repair habits—uninitiated
                  app users, street-referral regulars, vetted-only clients, and
                  reluctant DIYers—to understand how they handle maintenance
                  emergencies without compromising safety or overpaying.
                </p>
                <p>
                  Across every group, three tensions stood out: fear of
                  unverified strangers at the gate, arbitrary on-site pricing,
                  and deposit anxiety—which became the foundation for our
                  upfront verification badges, fixed starting rates, and escrow
                  protection.
                </p>
              </div>
            </div>

            {/* Respondent Dot-Matrix Card */}
            <div className="w-full lg:w-[488px] shrink-0 bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[16px] px-[32px] sm:px-[44px] py-[44px] flex flex-col gap-[36px]">
              {insightGroups.map((group) => (
                <div key={group.title} className="flex flex-col gap-[10px]">
                  <p className="text-[13px] font-semibold text-[#0f172a]">
                    {group.title}
                  </p>
                  <div className="flex items-center gap-[8px] flex-wrap">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <img
                        key={i}
                        src={
                          i < group.activeCount
                            ? "/assets/handynaija/icon-user-active.svg"
                            : "/assets/handynaija/icon-user-inactive.svg"
                        }
                        alt=""
                        width={16}
                        height={16}
                        className="size-[16px] shrink-0"
                      />
                    ))}
                  </div>
                  <p className="text-[12px] leading-[1.55] text-[#57534e]">
                    {group.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Who I Designed For */}
          <section id="users" className="scroll-mt-[110px] flex flex-col gap-[36px]">
            <div className="flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Who I Designed For
              </h2>
              <p className="text-[16px] leading-[1.55] text-[#57534e]">
                HandyNaija is a two-sided marketplace. Designing a trusted
                booking loop meant balancing the homeowner&apos;s need for
                safety and transparent pricing against the artisan&apos;s need
                for steady jobs and guaranteed payout.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              {/* Persona 1 */}
              <div className="bg-[#787774] rounded-[16px] pt-[14px] flex flex-col">
                <p className="px-[28px] pb-[10px] text-[14px] text-white">
                  User Type 1
                </p>
                <div className="bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[16px] p-[28px] flex-1 flex flex-col gap-[22px]">
                  <img
                    src="/assets/handynaija/persona-homeowner.png"
                    alt="The Homeowner"
                    loading="lazy"
                    decoding="async"
                    className="size-[60px] object-contain"
                  />
                  <div className="flex flex-col gap-[12px]">
                    <h3 className="text-[20px] font-semibold text-[#0f172a]">
                      The Homeowner
                    </h3>
                    <ul className="list-disc pl-[20px] flex flex-col gap-[10px] text-[14px] leading-[1.55] text-[#57534e]">
                      <li>
                        Needs urgent or routine home repairs without inviting
                        unverified strangers into their compound
                      </li>
                      <li>
                        Tired of arbitrary on-site quotes, stressful haggling,
                        and artisans disappearing after taking deposits
                      </li>
                      <li>
                        Wants upfront proof of identity, trade vetting (Master
                        Artisans), and transparent starting rates
                      </li>
                      <li>
                        Needs payment protection that holds funds safely until
                        the repair is verified complete
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Persona 2 */}
              <div className="bg-[#787774] rounded-[16px] pt-[14px] flex flex-col">
                <p className="px-[28px] pb-[10px] text-[14px] text-white">
                  User Type 2
                </p>
                <div className="bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[16px] p-[28px] flex-1 flex flex-col gap-[22px]">
                  <img
                    src="/assets/handynaija/persona-technician.png"
                    alt="The Local Technician"
                    loading="lazy"
                    decoding="async"
                    className="size-[60px] object-contain"
                  />
                  <div className="flex flex-col gap-[12px]">
                    <h3 className="text-[20px] font-semibold text-[#0f172a]">
                      The Local Technician
                    </h3>
                    <ul className="list-disc pl-[20px] flex flex-col gap-[10px] text-[14px] leading-[1.55] text-[#57534e]">
                      <li>
                        Skilled plumber, electrician, or AC technician relying
                        heavily on inconsistent word-of-mouth referrals
                      </li>
                      <li>
                        Hesitates to commute across Lagos traffic without clear
                        job details or commitment from the client
                      </li>
                      <li>
                        Wants a fair way to win jobs based on verified track
                        record and ratings rather than undercutting prices
                      </li>
                      <li>
                        Needs guaranteed escrow funds locked before arrival and
                        instant payout upon job sign-off
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. User Flow */}
          <section id="user-flow" className="scroll-mt-[110px] flex flex-col gap-[36px]">
            <div className="flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                User Flow
              </h2>
              <p className="text-[16px] leading-[1.55] text-[#57534e]">
                I mapped both sides of the marketplace end-to-end before
                touching high-fidelity UI—the homeowner&apos;s
                request-to-booking journey and the artisan&apos;s
                job-alert-to-completion journey—so the verification and escrow
                rules stayed aligned across both apps.
              </p>
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              <div className="rounded-[20px] overflow-hidden border border-[rgba(120,119,116,0.3)] bg-[#f0ede7]">
                <img
                  src="/assets/Handynaija%20User%20Flow1.png"
                  alt="HandyNaija Homeowner end-to-end user flow"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain block"
                />
              </div>
              <div className="rounded-[20px] overflow-hidden border border-[rgba(120,119,116,0.3)] bg-[#f0ede7]">
                <img
                  src="/assets/Handynaija%20User%20Flow2.png"
                  alt="HandyNaija Artisan end-to-end user flow"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain block"
                />
              </div>
            </div>
          </section>

          {/* 6. Structured Scoping */}
          <section
            id="structured-scoping"
            className="scroll-mt-[110px] flex flex-col gap-[36px]"
          >
            <div className="flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Structured Scoping
              </h2>
              <p className="text-[16px] leading-[1.55] text-[#57534e]">
                Our earliest instinct was a familiar directory model—let users
                browse nearby artisans and message them directly. Testing
                revealed a fatal flaw: open chat immediately dragged
                negotiations off-platform into phone calls and arbitrary
                pricing. I restructured entry around a 3-step diagnostic intake
                so scope, photos, and location are locked before matching.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-10 lg:gap-[40px] items-stretch">
              {/* Rejected Column */}
              <div className="flex flex-col gap-[28px]">
                <h3 className="font-editorial text-[20px] leading-[1.4] text-[#0f172a] font-normal">
                  Rejected · Open Directory + Free chat
                </h3>
                <div className="flex flex-col gap-[28px]">
                  {rejectedPoints.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-[16px] pb-[24px] border-b border-dashed border-[#e7e5e4]"
                    >
                      <img
                        src="/assets/handynaija/icon-close-x.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="size-[16px] mt-[4px] shrink-0"
                      />
                      <p className="text-[16px] leading-[1.5] text-[#78716c]">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Center Vertical Divider */}
              <div
                aria-hidden="true"
                className="hidden lg:block w-px bg-[#e7e5e4]"
              />

              {/* Shipped Column */}
              <div className="flex flex-col gap-[28px]">
                <h3 className="font-editorial text-[20px] leading-[1.4] text-[#0f172a] font-normal flex items-center gap-[8px] flex-wrap">
                  <span>Shipped 3-step Structured Request</span>
                  <img
                    src="/assets/handynaija/icon-arrow-right.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="size-[16px] shrink-0"
                  />
                  <span>Select Pro</span>
                </h3>
                <div className="flex flex-col gap-[28px]">
                  {shippedPoints.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-[16px] pb-[24px] border-b border-dashed border-[#e7e5e4]"
                    >
                      <img
                        src="/assets/handynaija/icon-check.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="size-[16px] mt-[4px] shrink-0"
                      />
                      <p className="text-[16px] leading-[1.5] text-[#0f172a]">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 7. Select Pro */}
          <section
            id="select-pro"
            className="scroll-mt-[110px] flex flex-col lg:flex-row items-start gap-10 lg:gap-[40px]"
          >
            <div className="w-full lg:w-[360px] shrink-0 flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Select Pro
              </h2>
              <p className="text-[16px] leading-[1.55] text-[#57534e]">
                To balance homeowner safety with fair artisan discovery, I
                designed each Select Pro card around four scannable trust
                signals: verification tiers, completed jobs, transparent
                starting rates, and live availability.
              </p>
            </div>

            <SelectProShowcase />
          </section>

          {/* 8. Milestone Escrow (Interactive Video Player) */}
          <section
            id="milestone-escrow"
            className="scroll-mt-[110px] flex flex-col gap-[36px]"
          >
            <div className="flex flex-col gap-[12px]">
              <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
                Milestone Escrow
              </h2>
              <p className="text-[16px] leading-[1.55] text-[#57534e]">
                Neither side trusts direct cash before work is verified—paying
                upfront scares homeowners, while commuting without commitment
                scares artisans across Lagos traffic. I designed a 3-state
                escrow lifecycle visible to both sides: locking funds before
                dispatch, marking work complete on-site, and releasing payout
                with a single confirmation button.
              </p>
            </div>

            <MilestoneEscrowPlayer />
          </section>

          {/* 9. Core Flows (Interactive 5-Flow Video Switcher) */}
          <section id="core-flows" className="scroll-mt-[110px] flex flex-col gap-[28px]">
            <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
              Core Flows
            </h2>
            <CoreFlowsSwitcher />
          </section>

          {/* 10. Brand Guidelines */}
          <section id="brand-guidelines" className="scroll-mt-[110px]">
            <BrandGuidelinesCarousel />
          </section>

          {/* 11. What I Learned */}
          <section id="what-i-learned" className="scroll-mt-[110px] flex flex-col gap-[18px]">
            <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium">
              What I Learned
            </h2>
            <ul className="list-disc pl-[22px] flex flex-col gap-[18px] text-[16px] leading-[1.6] text-[#57534e]">
              <li>
                In informal markets, trust is a UI problem, not a policy
                problem. Users rarely read terms of service; they look for
                immediate visual cues—like Master Artisan verification badges,
                transparent starting rates, and a visible escrow status—before
                opening their gate to a stranger.
              </li>
              <li>
                Designing two-sided products means protecting incentives
                equally. Early on, it was easy to over-optimize for the
                homeowner. Mapping the artisan&apos;s experience revealed that
                guaranteed funds before commuting across Lagos traffic was just
                as critical to retention as homeowner safety.
              </li>
              <li>
                Structure beats freedom when stakes are high. Replacing
                open-ended chat with a 3-step diagnostic intake felt restrictive
                at first, but removing pricing ambiguity turned out to be the
                biggest driver of booking confidence for both sides.
              </li>
            </ul>
          </section>

          {/* 12. Check out more work */}
          <section className="flex flex-col items-center gap-[36px] pt-[12px]">
            <h2 className="font-editorial text-[32px] leading-[1.2] text-[#0f172a] font-medium text-center">
              Check out more work
            </h2>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              {/* HeckerPeople */}
              <Link
                href="/case-studies/heckerpeople"
                className="group bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[24px] p-[24px] h-[380px] flex flex-col gap-[18px] transition-all duration-300 hover:border-[#787774]/75 hover:shadow-[0_18px_36px_-18px_rgba(15,23,42,0.16)]"
              >
                <div className="flex flex-col gap-[4px]">
                  <div className="flex items-center gap-[10px]">
                    <img
                      src="/assets/Heckerpeople%20Logo.png"
                      alt="HeckerPeople logo"
                      className="size-[26px] rounded-[6px] object-contain"
                    />
                    <span className="font-editorial text-[22px] leading-[1.3] text-[#0f172a]">
                      HeckerPeople
                    </span>
                  </div>
                  <p className="text-[15px] text-[#78716c]">
                    Streamlining HR operations at scale
                  </p>
                </div>
                <div className="flex-1 rounded-[16px] overflow-hidden bg-white relative">
                  <img
                    src="/assets/project-heckerpeople-fg.jpg"
                    alt="HeckerPeople preview"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              {/* Rentimo */}
              <Link
                href="/case-studies/rentimo"
                className="group bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[24px] p-[24px] h-[380px] flex flex-col gap-[18px] transition-all duration-300 hover:border-[#787774]/75 hover:shadow-[0_18px_36px_-18px_rgba(15,23,42,0.16)]"
              >
                <div className="flex flex-col gap-[4px]">
                  <div className="flex items-center gap-[10px]">
                    <div className="relative size-[26px] rounded-[6px] overflow-hidden shrink-0">
                      <img
                        src="/assets/logo-rentimo.png"
                        alt="Rentimo logo"
                        loading="lazy"
                        decoding="async"
                        className="absolute h-[114.15%] w-[214.15%] left-[-57.13%] top-[-6.45%] max-w-none"
                      />
                    </div>
                    <span className="font-editorial text-[22px] leading-[1.3] text-[#0f172a]">
                      Rentimo
                    </span>
                  </div>
                  <p className="text-[15px] text-[#78716c]">
                    Simplifying property management and tenant workflows
                  </p>
                </div>
                <div className="flex-1 rounded-[16px] overflow-hidden bg-white relative">
                  <img
                    src="/assets/project-rentimo.jpg"
                    alt="Rentimo preview"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
