import Link from "next/link";
import { projects } from "@/data/projects";

export default function MoreCaseStudies({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const otherProjects = projects.filter((p) => p.slug !== currentSlug);

  return (
    <div className="pt-[24px] border-t border-[#e7e5e4] flex flex-col gap-[24px]">
      <h2 className="font-editorial text-[28px] leading-[1.2] text-[#0f172a] font-normal">
        More Case Studies
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[28px]">
        {otherProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/case-studies/${project.slug}`}
            className="group flex flex-col gap-[14px]"
          >
            {/* Visual Element Matching Home Page (No Outer Frame) */}
            {project.visualType === "video" && project.videoSrc ? (
              <div className="relative w-full aspect-[16/10] rounded-[16px] overflow-hidden bg-[#f0ede7] border border-[rgba(120,119,116,0.22)]">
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
              <div className="triptych-card w-full aspect-[16/10] rounded-[16px] border border-[rgba(120,119,116,0.22)]">
                <div className="absolute inset-0 flex items-end justify-center px-[5%] sm:px-[7%]">
                  <div className="triptych-phone triptych-phone-left relative z-10 w-[33%] h-[82%] -mr-[5%] translate-y-[6px] rounded-t-[18px] sm:rounded-t-[22px] bg-gradient-to-b from-white/95 to-white/75 p-[4px] pb-0 ring-1 ring-black/[0.08] shadow-[0_14px_30px_-10px_rgba(15,23,42,0.16)]">
                    <div className="size-full rounded-t-[14px] sm:rounded-t-[18px] overflow-hidden bg-white">
                      <img
                        src={project.fanImages[0]}
                        alt={`${project.name} screen 1`}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover object-top block select-none"
                      />
                    </div>
                  </div>

                  <div className="triptych-phone triptych-phone-center relative z-20 w-[36%] h-[91%] translate-y-[6px] rounded-t-[20px] sm:rounded-t-[24px] bg-gradient-to-b from-white to-white/85 p-[4px] sm:p-[5px] pb-0 ring-1 ring-black/[0.09] shadow-[0_22px_44px_-12px_rgba(15,23,42,0.24),0_4px_12px_-2px_rgba(15,23,42,0.08)]">
                    <div className="size-full rounded-t-[16px] sm:rounded-t-[19px] overflow-hidden bg-white">
                      <img
                        src={project.fanImages[1]}
                        alt={`${project.name} screen 2`}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover object-top block select-none"
                      />
                    </div>
                  </div>

                  <div className="triptych-phone triptych-phone-right relative z-10 w-[33%] h-[82%] -ml-[5%] translate-y-[6px] rounded-t-[18px] sm:rounded-t-[22px] bg-gradient-to-b from-white/95 to-white/75 p-[4px] pb-0 ring-1 ring-black/[0.08] shadow-[0_14px_30px_-10px_rgba(15,23,42,0.16)]">
                    <div className="size-full rounded-t-[14px] sm:rounded-t-[18px] overflow-hidden bg-white">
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
              <div className="relative w-full aspect-[16/10] rounded-[16px] overflow-hidden bg-[#f0ede7] border border-[rgba(120,119,116,0.22)]">
                <img
                  src={project.imageSrc}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover rounded-[16px]"
                />
              </div>
            )}

            {/* Clean Text Underneath (No Logo) */}
            <div className="flex flex-col gap-[3px]">
              <span className="font-editorial text-[22px] leading-[1.3] text-[#0f172a] group-hover:underline decoration-from-font underline-offset-4">
                {project.name}
              </span>
              <p className="text-[15px] leading-[1.45] text-[#78716c]">
                {project.tagline}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
