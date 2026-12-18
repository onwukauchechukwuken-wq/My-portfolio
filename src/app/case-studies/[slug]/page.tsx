import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import MoreCaseStudies from "@/components/MoreCaseStudies";

export function generateStaticParams() {
  return projects
    .filter((p) => p.slug !== "handynaija" && p.slug !== "heckerpeople")
    .map((p) => ({ slug: p.slug }));
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="w-full max-w-[1074px] mx-auto px-6 pt-16 pb-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[14px] text-[#57534e] hover:text-[#0f172a] transition-colors mb-10"
      >
        <span>←</span>
        <span>Back to Home</span>
      </Link>

      <div className="flex flex-col gap-6 max-w-[720px]">
        <div className="flex items-center gap-3">
          {project.logoType === "svg" ? (
            <img
              src={project.logoSrc}
              alt={`${project.name} logo`}
              className="size-[28px] block"
            />
          ) : (
            <div className="relative h-[28px] w-[26.7px] overflow-hidden rounded-[6px]">
              <img
                src={project.logoSrc}
                alt={`${project.name} logo`}
                className="absolute h-[114.15%] w-[214.15%] left-[-57.13%] top-[-6.45%] max-w-none"
              />
            </div>
          )}
          <h1 className="font-editorial text-[36px] sm:text-[44px] leading-[1.2] text-[#0f172a]">
            {project.name}
          </h1>
        </div>

        <p className="text-[18px] text-[#78716c] leading-[1.5]">
          {project.tagline}
        </p>

        <p className="text-[16px] text-[#57534e] leading-[1.6]">
          {project.description}
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#787774]/20 text-[15px]">
          <div>
            <dt className="text-[#78716c] text-[13px] mb-1">Year</dt>
            <dd className="text-[#0f172a] font-medium">{project.year}</dd>
          </div>
          <div>
            <dt className="text-[#78716c] text-[13px] mb-1">Role</dt>
            <dd className="text-[#0f172a] font-medium">{project.role}</dd>
          </div>
          <div>
            <dt className="text-[#78716c] text-[13px] mb-1">Scope</dt>
            <dd className="text-[#0f172a] font-medium">{project.scope}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-12 rounded-[20px] overflow-hidden border border-[#787774]/25 bg-[#f0ede7] aspect-[16/10] relative">
        <img
          src={project.imageSrc}
          alt={`${project.name} case study showcase`}
          className="size-full object-cover"
        />
      </div>

      <div className="mt-20">
        <MoreCaseStudies currentSlug={project.slug} />
      </div>
    </div>
  );
}
