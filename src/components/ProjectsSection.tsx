import Link from "next/link";
import { projects } from "@/data/projects";
import MaskReveal from "@/components/MaskReveal";

export default function ProjectsSection() {
  return (
    <section
      id="work"
      className="w-full pt-[64px] md:pt-[112px] lg:pt-[144px] pb-[56px] md:pb-[84px] lg:pb-[96px] px-5 sm:px-6 md:px-10"
    >
      {/* Section Heading */}
      <div className="max-w-[1074px] mx-auto pb-[48px] md:pb-[72px] lg:pb-[88px] flex flex-col items-center justify-center text-center">
        <h2 className="font-editorial text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.3] text-[var(--fg-heading)] font-normal">
          <MaskReveal variant="text" delay={0}>
            <span className="inline-flex items-center justify-center gap-[8px] sm:gap-[10px] flex-wrap">
              <span>Solving</span>
              <span className="inline-block align-middle animate-icon-float">
                <img
                  src="/assets/laptop-emoji.png"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="inline-block w-[34px] h-[28px] sm:w-[41.47px] sm:h-[34.72px] object-cover translate-y-[2px]"
                />
              </span>
              <span>Problems</span>
            </span>
          </MaskReveal>
          <MaskReveal variant="text" delay={110}>
            <span className="block mt-1">That Actually Matter</span>
          </MaskReveal>
        </h2>
      </div>

      {/* Centered Projects Stack */}
      <div className="max-w-[1074px] mx-auto flex flex-col gap-[72px] md:gap-[96px] lg:gap-[128px]">
          {projects.map((project) => (
            <article
              key={project.slug}
              id={`project-${project.slug}`}
              className="flex flex-col lg:flex-row items-stretch gap-7 md:gap-10 lg:gap-[68px]"
            >
              {/* Left Details Column */}
              <MaskReveal
                variant="text"
                delay={40}
                className="w-full lg:w-[420.6px] shrink-0"
              >
                <div className="w-full h-full flex flex-col justify-between gap-[28px] md:gap-[36px] lg:gap-[44px] py-1">
                {/* Header + Description */}
                <div className="flex flex-col gap-[18px]">
                  <div className="flex flex-col gap-[6px]">
                    <div className="flex items-center gap-[10px]">
                      {project.logoType === "svg" ? (
                        <div className="relative size-[28px] shrink-0 rounded-[6px] overflow-hidden">
                          <img
                            src={project.logoSrc}
                            alt={`${project.name} logo`}
                            className="size-full object-contain block"
                          />
                        </div>
                      ) : (
                        <div className="relative size-[28px] overflow-hidden shrink-0 rounded-[6px]">
                          <img
                            src={project.logoSrc}
                            alt={`${project.name} logo`}
                            className="absolute h-[114.15%] w-[214.15%] left-[-57.13%] top-[-6.45%] max-w-none"
                          />
                        </div>
                      )}
                      <h3 className="font-editorial text-[26px] leading-[1.3] text-[#0f172a] font-normal">
                        {project.name}
                      </h3>
                    </div>
                    <p className="text-[16px] leading-[1.5] text-[#78716c]">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-[16px] leading-[1.5] text-[#57534e]">
                    {project.description}
                  </p>
                </div>

                {/* Metadata List */}
                <dl className="flex flex-col gap-[12px] sm:gap-[16px] text-[15px] sm:text-[16px] leading-[1.5]">
                  <div className="flex items-baseline gap-[28px] sm:gap-[50px]">
                    <dt className="text-[#57534e] w-[46px] shrink-0">Year</dt>
                    <dd className="text-[#0f172a]">{project.year}</dd>
                  </div>
                  <div className="flex items-baseline gap-[28px] sm:gap-[50px]">
                    <dt className="text-[#57534e] w-[46px] shrink-0">Role</dt>
                    <dd className="text-[#0f172a]">{project.role}</dd>
                  </div>
                  <div className="flex items-baseline gap-[28px] sm:gap-[50px]">
                    <dt className="text-[#57534e] w-[46px] shrink-0">Scope</dt>
                    <dd className="text-[#0f172a]">{project.scope}</dd>
                  </div>
                </dl>

                {/* View Case Study Button */}
                <div className="w-full sm:w-auto">
                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="group/btn bg-black rounded-[10px] p-[1px] pb-[2px] h-[46px] sm:h-[44px] w-full sm:w-auto inline-flex transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-6px_rgba(0,0,0,0.35)] active:translate-y-0 active:scale-[0.98]"
                  >
                    <span className="w-full sm:w-auto bg-gradient-to-b from-black to-[#444444] group-hover/btn:from-[#1a1a1a] group-hover/btn:to-[#4f4f4f] border-t border-l border-r border-[#646464] rounded-[9px] flex items-center justify-center px-[20px] transition-colors duration-200">
                      {/* Leading icon collapses smoothly on hover */}
                      <span className="flex shrink-0 items-center overflow-hidden transition-all duration-300 ease-out w-[16px] mr-[8px] group-hover/btn:w-0 group-hover/btn:mr-0">
                        <img
                          src="/assets/icon-notebook.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="block size-[16px] shrink-0 transition-opacity duration-200 group-hover/btn:opacity-0"
                        />
                      </span>

                      <span className="font-geist font-medium text-[14px] leading-none tracking-[-0.2px] text-white whitespace-nowrap">
                        View Case Study
                      </span>

                      {/* Trailing right arrow expands smoothly on hover */}
                      <span className="flex shrink-0 items-center overflow-hidden transition-all duration-300 ease-out w-0 ml-0 group-hover/btn:w-[16px] group-hover/btn:ml-[8px]">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          className="size-[16px] shrink-0 text-white transition-opacity duration-200 opacity-0 group-hover/btn:opacity-100"
                        >
                          <path
                            d="M5 12h14M13 5l7 7-7 7"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </span>
                  </Link>
                </div>
                </div>
              </MaskReveal>

              {/* Right Visual Card */}
              <MaskReveal
                variant="media"
                delay={140}
                className={`flex-1 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto ${project.minHeightClass}`}
              >
              {project.visualType === "video" && project.videoSrc ? (
                <div
                  className="relative size-full rounded-[16px] overflow-hidden bg-[var(--bg-card)] border border-[var(--stroke-subtle)]"
                >
                  <video
                    src={project.videoSrc}
                    poster={project.imageSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 size-full object-cover rounded-[16px]"
                  />
                </div>
              ) : project.visualType === "fan-stack" && project.fanImages ? (
                <div
                  className="triptych-card size-full rounded-[16px] border border-[var(--stroke-subtle)]"
                >
                  {/* 3 Upright Soft-Bezel Phones Anchored to Bottom Edge */}
                  <div className="absolute inset-0 flex items-end justify-center px-[5%] sm:px-[7%]">
                    {/* Left Flanking Phone */}
                    <div className="triptych-phone triptych-phone-left relative z-10 w-[33%] h-[82%] -mr-[5%] translate-y-[6px] rounded-t-[22px] sm:rounded-t-[26px] bg-gradient-to-b from-white/95 to-white/75 p-[4px] sm:p-[5px] pb-0 ring-1 ring-black/[0.08] shadow-[0_14px_30px_-10px_rgba(15,23,42,0.16)]">
                      <div className="size-full rounded-t-[18px] sm:rounded-t-[21px] overflow-hidden bg-white">
                        <img
                          src={project.fanImages[0]}
                          alt={`${project.name} screen 1`}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover object-top block select-none"
                        />
                      </div>
                    </div>

                    {/* Center Foreground Phone */}
                    <div className="triptych-phone triptych-phone-center relative z-20 w-[36%] h-[91%] translate-y-[6px] rounded-t-[24px] sm:rounded-t-[28px] bg-gradient-to-b from-white to-white/85 p-[5px] sm:p-[6px] pb-0 ring-1 ring-black/[0.09] shadow-[0_22px_44px_-12px_rgba(15,23,42,0.24),0_4px_12px_-2px_rgba(15,23,42,0.08)]">
                      <div className="size-full rounded-t-[19px] sm:rounded-t-[22px] overflow-hidden bg-white">
                        <img
                          src={project.fanImages[1]}
                          alt={`${project.name} screen 2`}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover object-top block select-none"
                        />
                      </div>
                    </div>

                    {/* Right Flanking Phone */}
                    <div className="triptych-phone triptych-phone-right relative z-10 w-[33%] h-[82%] -ml-[5%] translate-y-[6px] rounded-t-[22px] sm:rounded-t-[26px] bg-gradient-to-b from-white/95 to-white/75 p-[4px] sm:p-[5px] pb-0 ring-1 ring-black/[0.08] shadow-[0_14px_30px_-10px_rgba(15,23,42,0.16)]">
                      <div className="size-full rounded-t-[18px] sm:rounded-t-[21px] overflow-hidden bg-white">
                        <img
                          src={project.fanImages[2]}
                          alt={`${project.name} screen 3`}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover object-top block select-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="relative size-full rounded-[16px] overflow-hidden bg-[var(--bg-card)]"
                >
                  {project.visualType === "single" ? (
                    <img
                      src={project.imageSrc}
                      alt={`${project.name} showcase`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover rounded-[16px]"
                    />
                  ) : (
                    <div className="absolute inset-0 rounded-[16px] overflow-hidden">
                      {project.imageBgSrc && (
                        <img
                          src={project.imageBgSrc}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className="absolute h-[91.36%] left-[-20.09%] top-[8.64%] w-[138.4%] max-w-none"
                        />
                      )}
                      <img
                        src={project.imageSrc}
                        alt={`${project.name} showcase`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover rounded-[16px]"
                      />
                    </div>
                  )}
                </div>
              )}
              </MaskReveal>
            </article>
          ))}
      </div>
    </section>
  );
}
