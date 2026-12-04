export default function ResumePage() {
  return (
    <div className="w-full max-w-[760px] mx-auto px-6 pt-20 pb-8">
      <h1 className="font-editorial text-[36px] sm:text-[42px] leading-[1.2] text-[#0f172a] mb-8">
        Resume
      </h1>
      <div className="flex flex-col gap-8 border-t border-[#787774]/20 pt-8">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-editorial text-[22px] text-[#0f172a]">
              Product Designer — Heckerbella
            </h2>
            <span className="text-[14px] text-[#78716c]">2025 — Present</span>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#57534e] mt-2">
            Designing core employee and administrative workflows for
            HeckerPeople and maintaining modular enterprise design systems.
          </p>
        </div>
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-editorial text-[22px] text-[#0f172a]">
              Lead Product Designer — HandyNaija
            </h2>
            <span className="text-[14px] text-[#78716c]">2026</span>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#57534e] mt-2">
            Led dual-sided mobile app design, brand identity, and 3-state escrow
            hiring workflows for homeowners and vetted artisans in Lagos.
          </p>
        </div>
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-editorial text-[22px] text-[#0f172a]">
              Product Designer — Rentimo
            </h2>
            <span className="text-[14px] text-[#78716c]">2026</span>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#57534e] mt-2">
            Designed end-to-end property discovery, transparent rent tracking,
            and digital lease management mobile flows.
          </p>
        </div>
      </div>
    </div>
  );
}
