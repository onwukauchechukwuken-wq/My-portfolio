import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Uchechukwu Onwuka's design process, favorite tools, and work experience crafting B2B software and consumer marketplaces in Lagos, Nigeria.",
  openGraph: {
    title: "About — Uchechukwu Onwuka",
    description:
      "Learn about Uchechukwu Onwuka's design process, favorite tools, and work experience crafting B2B software and consumer marketplaces.",
    url: "https://ucheonwuka.site/about",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "About Uchechukwu Onwuka — Product Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About — Uchechukwu Onwuka",
    description:
      "Learn about Uchechukwu Onwuka's design process, favorite tools, and work experience crafting B2B software and consumer marketplaces.",
    images: ["/opengraph-image.png"],
  },
};

const processSteps = [
  {
    title: "Discovery Call",
    description:
      "Aligning on business goals, user constraints before touching a canvas so we solve the right problem first.",
    icon: "/assets/about/process-discovery.png",
    iconType: "cropped-discovery" as const,
    delay: "0s",
  },
  {
    title: "IA & User flow",
    description:
      "Mapping end-to-end user journeys, edge cases, and system rules across every role to eliminate dead ends early.",
    icon: "/assets/about/process-ia.png",
    iconType: "cover" as const,
    delay: "-0.6s",
  },
  {
    title: "UI Design",
    description:
      "Crafting high-contrast UI, scalable component libraries, and interactive prototypes built for real-world usability.",
    icon: "/assets/about/process-ui.png",
    iconType: "cover" as const,
    delay: "-1.2s",
  },
  {
    title: "Handoff & Launch",
    description:
      "Partnering closely with engineers through QA, polish, and iteration to ensure the live build matches the design intent.",
    icon: "/assets/about/process-handoff.png",
    iconType: "cover" as const,
    delay: "-1.8s",
  },
];

const tools = [
  {
    name: "Figma",
    description:
      "My primary workspace for end-to-end UI/UX flows, scalable design systems, variables, and interactive prototypes.",
    icon: "/assets/about/tool-figma.png",
    crop: "h-[123.67%] left-[-11.74%] top-[-12.17%] w-[122.76%]",
    rounded: false,
  },
  {
    name: "Framer",
    description:
      "Where I translate static layouts into responsive, live websites with fluid motion and production polish.",
    icon: "/assets/about/tool-framer.png",
    crop: "h-[125.21%] left-[-11.51%] top-[-12.39%] w-[122.98%]",
    rounded: false,
  },
  {
    name: "Gemini",
    description:
      "My thinking partner for structuring complex product logic, stress-testing edge cases, and refining UX copy.",
    icon: "/assets/about/tool-gemini.png",
    crop: "h-[123.48%] left-[-11.73%] top-[-11.46%] w-[122.69%]",
    rounded: false,
  },
  {
    name: "Antigravity",
    description:
      "Used to bridge design and code, building interactive web experiences and custom portfolio components directly.",
    icon: "/assets/about/tool-antigravity.png",
    crop: "h-[124.14%] left-[-11.53%] top-[-12%] w-[123.55%]",
    rounded: false,
  },
  {
    name: "Github",
    description:
      "Essential for version control, collaborating smoothly with software developers, and shipping front-end updates cleanly.",
    icon: "/assets/about/tool-github.png",
    crop: null,
    rounded: true,
  },
  {
    name: "Google Flow",
    description:
      "Helps me rapidly explore fluid motion concepts, visual storytelling, and AI-assisted creative direction daily.",
    icon: "/assets/about/tool-google-flow.png",
    crop: "h-[123.99%] left-[-11.66%] top-[-11.55%] w-[123.41%]",
    rounded: false,
  },
  {
    name: "Mobbin",
    description:
      "My go-to reference library for benchmarking real-world mobile patterns, onboarding flows, and checkout states.",
    icon: "/assets/about/tool-mobbin.png",
    crop: null,
    rounded: true,
  },
  {
    name: "Recent.design",
    description:
      "Daily visual inspiration for studying high-craft editorial typography, dark-mode contrast, and modern web layouts.",
    icon: "/assets/about/tool-recent-design.png",
    crop: "h-[120.44%] left-[-10.87%] top-[-10.22%] w-[121.93%]",
    rounded: false,
  },
];

const experiences = [
  {
    role: "Product Designer",
    company: "Heckerbella Ltd. - (Remote)",
    period: "Apr 2025 - Present",
    logoType: "heckerbella-mask" as const,
  },
  {
    role: "Product Designer",
    company: "HandyNaija. - (Contract)",
    period: "Jun 2026 - Present",
    logoType: "handynaija" as const,
  },
  {
    role: "Product Designer",
    company: "Rentimo - (Contract)",
    period: "Apr 2025 - Present",
    logoType: "rentimo" as const,
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Intro & Portrait Section */}
      <section className="w-full pt-[72px] md:pt-[96px] pb-[88px] md:pb-[128px] px-6 md:px-10">
        <div className="max-w-[1076px] mx-auto flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-[56px]">
          {/* Left Bio Copy */}
          <div className="w-full lg:w-[556px] shrink-0 flex flex-col gap-[24px]">
            <h1 className="font-editorial text-[28px] sm:text-[32px] leading-[1.2] text-[#0f172a] font-normal max-w-[465px]">
              I’m Uche — I design clear systems for real-world products.
            </h1>

            <div className="flex flex-col gap-[18px] text-[16px] leading-[1.55] text-[#57534e]">
              <p>
                I design at Heckerbella, where I work on internal B2B tools like
                Heckermind and HeckerPeople alongside multi-role administrative
                systems. Alongside that, I lead product and brand design on
                contract for HandyNaija, a two-sided home-services marketplace
                built around escrow protection, and Rentimo, a smart rental and
                property management app.
              </p>
              <p>
                I care about clarity, craft, and trust. I’m the person who
                notices when spacing is two pixels off, and I will gladly obsess
                over how an edge case behaves when a connection drops or a
                transaction stalls. Growing up in Nigeria taught me that when
                people rely on software for work, housing, or daily services,
                dependability matters more than decoration.
              </p>
              <p>
                My process starts with noticing: where users hesitate, where
                expectations break, and where an interface assumes too much.
                With a Computer Science background and roots in illustration and
                brand identity, I map the system logic first, test a few
                directions side by side, and refine the strongest one until it
                feels obvious, calm, and effortless.
              </p>
              <p>
                AI is part of how I work every day — I use tools like Gemini and
                Antigravity to stress-test product flows, refine UX copy, and
                prototype interactive components directly in code—including
                parts of this portfolio. AI helps me move fast; taste and
                judgment decide what ships.
              </p>
              <p>
                Outside work, you’ll find me on the basketball court, lifting at
                the gym, locked into a match of EA Sports FC, or reading books
                on human behavior and personal discipline.
              </p>
            </div>
          </div>

          {/* Right Portrait Image */}
          <div className="w-full lg:flex-1 h-[420px] sm:h-[496px] relative rounded-[16px] overflow-hidden bg-[#f0ede7]">
            <img
              src="/assets/about/portrait-uche.jpg"
              alt="Uche Onwuka portrait"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-top rounded-[16px]"
            />
          </div>
        </div>
      </section>

      {/* How I Handle? So You Can Scale */}
      <section className="w-full pb-[96px] md:pb-[136px]">
        <div className="max-w-[1076px] mx-auto px-6 md:px-10 mb-[44px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <h2 className="font-editorial text-[34px] sm:text-[38px] leading-[1.2] text-[#0f172a] font-normal">
            <span className="block">How I Handle?</span>
            <span className="block">So You Can Scale</span>
          </h2>
          <p className="text-[16px] leading-[1.5] text-[#57534e] max-w-[467px]">
            A structured, collaborative approach that takes ideas from early
            ambiguity to shipped product.
          </p>
        </div>

        {/* Full-Width Top & Bottom Hairline Band */}
        <div className="w-full border-y border-[#e7e5e4]">
          <div className="max-w-[1076px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.title}
                className="flex flex-col justify-center gap-[24px] min-h-[250px] px-[28px] py-[28px] border-b sm:border-b-0 border-[#e7e5e4] sm:odd:border-r lg:border-r lg:first:border-l last:border-b-0"
              >
                <div
                  className="animate-icon-float w-fit"
                  style={{ "--float-delay": step.delay } as React.CSSProperties}
                >
                  {step.iconType === "cropped-discovery" ? (
                    <div className="relative h-[40px] w-[33px] overflow-hidden">
                      <img
                        src={step.icon}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute h-full left-[-11.26%] top-0 w-[121.32%] max-w-none"
                      />
                    </div>
                  ) : (
                    <div className="relative h-[40px] w-[47px]">
                      <img
                        src={step.icon}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-full object-contain block"
                      />
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-[12px]">
                  <h3 className="font-editorial text-[20px] leading-[1.2] text-[#0f172a] font-normal">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-[#57534e]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools I keep coming back to */}
      <section className="w-full pb-[96px] md:pb-[136px] px-6 md:px-10">
        <div className="max-w-[1076px] mx-auto flex flex-col gap-[44px]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <h2 className="font-editorial text-[34px] sm:text-[38px] leading-[1.2] text-[#0f172a] font-normal max-w-[320px]">
              Tools I keep coming back to.
            </h2>
            <p className="text-[16px] leading-[1.5] text-[#57534e] max-w-[467px]">
              My workflow combines interface precision, scalable systems, and
              modern AI prototyping.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px]">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[12px] min-h-[218px] px-[24px] py-[32px] flex flex-col items-center justify-center text-center gap-[12px] transition-colors duration-200 hover:border-[#787774]/75"
              >
                {tool.crop ? (
                  <div className="relative size-[42px] overflow-hidden shrink-0 rounded-[8px]">
                    <img
                      src={tool.icon}
                      alt={`${tool.name} icon`}
                      loading="lazy"
                      decoding="async"
                      className={`absolute max-w-none ${tool.crop}`}
                    />
                  </div>
                ) : (
                  <div className="relative size-[42px] overflow-hidden shrink-0 rounded-[8px]">
                    <img
                      src={tool.icon}
                      alt={`${tool.name} icon`}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover rounded-[8px]"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-[6px] items-center">
                  <h3 className="font-editorial text-[20px] leading-[1.2] text-[#0f172a] font-normal">
                    {tool.name}
                  </h3>
                  <p className="text-[12px] leading-[1.5] text-[#57534e] max-w-[215px]">
                    {tool.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="w-full pb-[40px] px-6 md:px-10">
        <div className="max-w-[1076px] mx-auto flex flex-col gap-[28px]">
          <h2 className="font-editorial text-[34px] sm:text-[38px] leading-[1.2] text-[#0f172a] font-normal">
            Work Experience
          </h2>

          <div className="flex flex-col">
            {experiences.map((item) => (
              <div
                key={item.company}
                className="border-b border-[#e7e5e4] py-[24px] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-[16px]">
                  {item.logoType === "heckerbella-mask" && (
                    <div className="bg-black border border-[#57534e]/80 rounded-[9px] size-[45px] flex items-center justify-center shrink-0">
                      <span
                        aria-hidden="true"
                        className="bg-white size-[27px] block"
                        style={{
                          maskImage:
                            'url("/assets/about/heckerbella-mask-lg.png")',
                          WebkitMaskImage:
                            'url("/assets/about/heckerbella-mask-lg.png")',
                          maskRepeat: "no-repeat",
                          WebkitMaskRepeat: "no-repeat",
                          maskSize: "27px 27px",
                          WebkitMaskSize: "27px 27px",
                        }}
                      />
                    </div>
                  )}

                  {item.logoType === "handynaija" && (
                    <div className="size-[45px] rounded-[9px] overflow-hidden shrink-0">
                      <img
                        src="/assets/handyNaija%20Logo.png"
                        alt="HandyNaija logo"
                        loading="lazy"
                        decoding="async"
                        className="size-full object-contain block"
                      />
                    </div>
                  )}

                  {item.logoType === "rentimo" && (
                    <div className="relative size-[45px] rounded-[9px] overflow-hidden shrink-0">
                      <img
                        src="/assets/logo-rentimo.png"
                        alt="Rentimo logo"
                        loading="lazy"
                        decoding="async"
                        className="absolute h-[114.15%] w-[214.15%] left-[-57.13%] top-[-6.45%] max-w-none"
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-[2px]">
                    <h3 className="font-editorial text-[20px] leading-[1.3] text-[#0f172a] font-normal">
                      {item.role}
                    </h3>
                    <p className="text-[14px] leading-[1.2] text-[#78716c]">
                      {item.company}
                    </p>
                  </div>
                </div>

                <p className="text-[16px] leading-[1.5] text-[#57534e] sm:text-right">
                  {item.period}
                </p>
              </div>
            ))}
          </div>

          {/* Resume CTA Button (Standard Web Size, Full-Width on Mobile) */}
          <div className="pt-2 w-full sm:w-auto">
            <a
              href="https://docs.google.com/document/d/1ofcypyU9xk9cnshQYRKn8mjdQsXvf6ql0kZ3oErnoLk/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-black rounded-[10px] p-[1px] pb-[2px] h-[46px] sm:h-[42px] w-full sm:w-auto inline-flex transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-4px_rgba(0,0,0,0.35)] active:translate-y-0 active:scale-[0.98]"
            >
              <span className="w-full sm:w-auto h-full bg-gradient-to-b from-black to-[#444444] group-hover:from-[#1a1a1a] group-hover:to-[#525252] border-t border-l border-r border-[#646464] rounded-[9px] flex items-center justify-center gap-[6px] px-[18px] transition-colors duration-200">
                <span className="font-geist font-medium text-[14px] leading-none tracking-[-0.2px] text-white whitespace-nowrap">
                  Resume
                </span>
                <img
                  src="/assets/icon-arrow-up-right-white.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="size-[16px] shrink-0 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
                />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
