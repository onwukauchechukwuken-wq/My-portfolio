"use client";

import { useState } from "react";
import Link from "next/link";

const EMAIL = "Onwukauchechukwuken@gmail.com";

const socialLinks = [
  {
    label: "Resume",
    href: "https://docs.google.com/document/d/1ofcypyU9xk9cnshQYRKn8mjdQsXvf6ql0kZ3oErnoLk/edit?usp=sharing",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/keno_ux?fqnt=dXF3YmFpOTFybGJu&utm_source=qr",
    external: true,
  },
  {
    label: "Linked In",
    href: "https://www.linkedin.com/in/uchechukwu-ken-onwuka-12218b1aa?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    external: true,
  },
  {
    label: "Pinterest",
    href: "https://pin.it/4FSjUJWfB",
    external: true,
  },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer className="w-full pt-[72px] md:pt-[112px] lg:pt-[144px] pb-[28px] md:pb-[32px] flex flex-col items-center overflow-hidden">
      <div className="w-full flex flex-col gap-[40px] md:gap-[56px] items-center">
        {/* Wordmark, Bio, Contact & Social Links */}
        <div className="w-full max-w-[1076px] px-5 sm:px-6 md:px-10 flex flex-col items-center">
          <div className="w-full max-w-[700px] flex flex-col gap-[32px] md:gap-[44px] items-center">
            <div className="w-full flex flex-col gap-[24px] items-center">
              {/* Wordmark + Availability */}
              <div className="flex flex-col gap-[16px] items-center">
                <div className="flex flex-wrap items-center justify-center gap-x-[8px] sm:gap-x-[10px] gap-y-2 select-none">
                  <span className="font-editorial uppercase text-[42px] sm:text-[60px] md:text-[75.5px] leading-none tracking-[0.2px] text-[#0f172a]">
                    Uche
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block bg-[var(--fg-primary)] w-[26px] h-[38px] sm:w-[34px] sm:h-[50px] md:w-[41.81px] md:h-[60.97px] shrink-0 transition-transform duration-300 hover:scale-110 hover:-rotate-3"
                    style={{
                      maskImage: 'url("/assets/footer-avatar-mask.png")',
                      WebkitMaskImage: 'url("/assets/footer-avatar-mask.png")',
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                    }}
                  />
                  <span className="font-editorial uppercase text-[42px] sm:text-[60px] md:text-[75.5px] leading-none tracking-[0.2px] text-[#0f172a]">
                    Onwuka
                  </span>
                  <span
                    className="inline-block shrink-0 animate-icon-float"
                    style={{ "--float-delay": "-0.8s" } as React.CSSProperties}
                  >
                    <span className="relative inline-block w-[54px] h-[34px] sm:w-[70px] sm:h-[44px] md:w-[88.17px] md:h-[54.52px] overflow-hidden">
                      <img
                        src="/assets/footer-robot.png"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute h-[154.26%] w-[117.56%] left-0 top-[-22.16%] max-w-none pointer-events-none"
                      />
                    </span>
                  </span>
                </div>

                <p className="text-[15px] sm:text-[16px] leading-[1.35] text-[#57534e] text-center max-w-[465px]">
                  I’m currently available for freelance work, design
                  collaborations, or creative opportunities. Let’s bring your
                  ideas to life.
                </p>
              </div>

              {/* Contact Email with Copy */}
              <div className="flex flex-col gap-[8px] items-center justify-center">
                <p className="text-[15px] sm:text-[16px] leading-[1.2] text-[#57534e] text-center">
                  Contact me:
                </p>
                <div className="relative flex items-center gap-[8px] max-w-full">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-[15px] sm:text-[18px] font-medium leading-[1.3] text-[#0f172a] hover:opacity-75 transition-opacity break-all text-center"
                    title="Send me an email"
                  >
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="group p-1 rounded hover:bg-[#f0ede7] transition-colors cursor-pointer shrink-0"
                  >
                    <img
                      src="/assets/icon-copy.svg"
                      alt=""
                      width={12}
                      height={12}
                      className="size-[12px] shrink-0 transition-transform duration-200 group-hover:scale-110 theme-icon"
                    />
                  </button>
                  {copied && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#0f172a] text-white text-[11px] font-geist whitespace-nowrap shadow-sm">
                      Copied to clipboard!
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center gap-[12px]">
              {socialLinks.map((social) => {
                const content = (
                  <>
                    <span>{social.label}</span>
                    <img
                      src="/assets/icon-arrow-up-right-dark.svg"
                      alt=""
                      width={10}
                      height={10}
                      className="size-[10px] shrink-0 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px] theme-icon"
                    />
                  </>
                );

                return social.external ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-[2px] font-rounded text-[12px] leading-[1.15] tracking-[-0.36px] text-[#0f172a] hover:opacity-70 transition-opacity"
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="group inline-flex items-center gap-[2px] font-rounded text-[12px] leading-[1.15] tracking-[-0.36px] text-[#0f172a] hover:opacity-70 transition-opacity"
                  >
                    {content}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width Static Sticker Collage */}
        <div className="w-full relative overflow-hidden">
          <div className="w-full aspect-[1920/354] relative">
            <img
              src="/assets/footer-stickers.png"
              alt="Design sticker badges collage"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover select-none pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom Copyright Row */}
      <div className="w-full max-w-[1076px] px-6 md:px-10 mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-rounded text-[14px] leading-[1.2] text-[#57534e]">
        <p>© Uchechukwu-Ken Onwuka 2026</p>
        <p>Built with ❤️ by me.</p>
      </div>
    </footer>
  );
}
