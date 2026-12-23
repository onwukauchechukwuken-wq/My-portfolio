import Link from "next/link";
import MaskReveal from "@/components/MaskReveal";

export default function HeroSection() {
  return (
    <section className="w-full pt-[24px] pb-[36px] md:pt-[44px] md:pb-[40px] lg:pt-[52px] lg:pb-[48px] px-5 sm:px-6 md:px-10">
      <div className="w-full max-w-[1074px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 md:gap-10 lg:gap-[72px] xl:gap-[96px]">
        {/* Left Editorial Intro */}
        <div className="font-editorial text-[26px] sm:text-[30px] lg:text-[28px] leading-[1.28] md:leading-[1.22] tracking-[-0.01em] flex flex-col gap-[10px] shrink-0 max-w-full">
          {/* Line 1 */}
          <MaskReveal variant="text" immediate delay={40}>
            <div className="flex flex-wrap items-center gap-x-[8px] gap-y-1">
              <span className="text-[var(--fg-secondary)]">Hello, I’m</span>
              <span className="inline-block relative size-[36px] sm:size-[40px] rounded-[5.333px] overflow-hidden shrink-0 align-middle transition-transform duration-300 hover:scale-105 hover:-rotate-2">
                <img
                  src="/assets/avatar-uche.png"
                  alt="Uche Onwuka"
                  className="size-full object-cover block theme-icon"
                />
              </span>
              <span className="text-[var(--fg-primary)]">Uche Onwuka.</span>
            </div>
          </MaskReveal>

          {/* Line 2 */}
          <MaskReveal variant="text" immediate delay={130}>
            <p className="leading-[1.28] md:leading-[1.22]">
              <span className="text-[var(--fg-secondary)]">A </span>
              <span className="text-[var(--fg-primary)]">Product Designer</span>
              <span className="text-[var(--fg-secondary)]"> Currently </span>
              <span className="text-[var(--fg-primary)]">Working at</span>
            </p>
          </MaskReveal>

          {/* Line 3 */}
          <MaskReveal variant="text" immediate delay={220}>
            <div className="flex flex-wrap items-center gap-x-[8px] gap-y-2">
              <a
                href="https://heckerbella.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-[5px] border-b border-dashed border-[var(--fg-secondary)] pb-[1px] hover:opacity-80 transition-opacity"
              >
                <span className="bg-black border-[0.5px] border-[#57534e] rounded-[6px] w-[29.66px] h-[30px] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <span
                    aria-hidden="true"
                    className="bg-white size-[18px] block"
                    style={{
                      maskImage: 'url("/assets/heckerbella-mask.png")',
                      WebkitMaskImage: 'url("/assets/heckerbella-mask.png")',
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskSize: "18px 18px",
                      WebkitMaskSize: "18px 18px",
                    }}
                  />
                </span>
                <span className="text-[var(--fg-primary)]">Heckerbella</span>
              </a>

              <span className="text-[var(--fg-secondary)]">
                Based In <span aria-label="Nigeria">🇳🇬</span>{" "}
                <span className="text-[var(--fg-primary)]">Nigeria, Lagos.</span>
              </span>
            </div>
          </MaskReveal>
        </div>

        {/* Right Bio & Glossy CTA Buttons */}
        <MaskReveal
          variant="text"
          immediate
          delay={280}
          className="w-full lg:max-w-[420px]"
        >
          <div className="flex flex-col gap-[24px] md:gap-[22px] items-start w-full">
            <p className="text-[16px] leading-[1.55] md:leading-[1.5] text-[var(--fg-secondary)]">
              In my experience, I have designed user interfaces and end-to-end
              experiences, architected modular component libraries, and shipped
              web and mobile products across companies like{" "}
              <a
                href="https://heckerbella.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-from-font underline-offset-2 hover:text-[var(--fg-primary)] transition-colors"
              >
                Heckerbella
              </a>
              ,{" "}
              <Link
                href="/case-studies/handynaija"
                className="underline decoration-from-font underline-offset-2 hover:text-[var(--fg-primary)] transition-colors"
              >
                HandyNaija
              </Link>
              , and{" "}
              <Link
                href="/case-studies/rentimo"
                className="underline decoration-from-font underline-offset-2 hover:text-[var(--fg-primary)] transition-colors"
              >
                Rentimo
              </Link>
              .
            </p>

          {/* Stacked vertically on phone, side-by-side on tablet & desktop */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-[12px] w-full md:w-auto">
            <a
              href="mailto:Onwukauchechukwuken@gmail.com"
              className="group bg-black rounded-[10px] p-[1px] pb-[2px] h-[48px] md:h-[42px] w-full md:w-auto md:min-w-[120px] inline-flex transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-4px_rgba(0,0,0,0.35)] active:translate-y-0 active:scale-[0.98]"
            >
              <span className="w-full h-full bg-gradient-to-b from-black to-[#444444] group-hover:from-[#1a1a1a] group-hover:to-[#525252] border-t border-l border-r border-[#646464] rounded-[9px] flex items-center justify-center gap-[6px] px-[18px] transition-colors duration-200">
                <span className="font-geist font-medium text-[15px] md:text-[14px] leading-none tracking-[-0.2px] text-white whitespace-nowrap">
                  Email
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

            <a
              href="https://www.linkedin.com/in/uchechukwu-ken-onwuka-12218b1aa?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-black rounded-[10px] p-[1px] pb-[2px] h-[48px] md:h-[42px] w-full md:w-auto md:min-w-[128px] inline-flex transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-4px_rgba(0,0,0,0.35)] active:translate-y-0 active:scale-[0.98]"
            >
              <span className="w-full h-full bg-gradient-to-b from-black to-[#444444] group-hover:from-[#1a1a1a] group-hover:to-[#525252] border-t border-l border-r border-[#646464] rounded-[9px] flex items-center justify-center gap-[6px] px-[18px] transition-colors duration-200">
                <span className="font-geist font-medium text-[15px] md:text-[14px] leading-none tracking-[-0.2px] text-white whitespace-nowrap">
                  Linked In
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
        </MaskReveal>
      </div>
    </section>
  );
}
