"use client";

import { useEffect, useRef, useState } from "react";

const ESCROW_VIDEO_SRC = "/videos/Milestone%20Escrow%20prototype.mov";
const SIMULATED_DURATION_SEC = 12;

const escrowSteps = [
  {
    id: 0,
    label: "Funds locked",
    description:
      "Before the artisan leaves for the job, the homeowner locks the agreed fee in escrow—protecting the homeowner's money while guaranteeing the artisan won't waste transport fare across Lagos traffic.",
  },
  {
    id: 1,
    label: "Marked complete",
    description:
      "Once the repair is finished on-site, the technician marks the milestone complete with verification photos, notifying the homeowner in real time to inspect the work.",
  },
  {
    id: 2,
    label: "One-tap release",
    description:
      "With a single confirmation tap, the homeowner approves the completed repair and releases escrow payout straight to the artisan's wallet with zero friction.",
  },
];

export default function MilestoneEscrowPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [videoReady, setVideoReady] = useState(false);

  const activeStepIndex =
    progress < 33.34 ? 0 : progress < 66.67 ? 1 : 2;

  // Smooth 60fps progress sync with real <video> (or simulated fallback if unavailable)
  useEffect(() => {
    if (!isPlaying) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const video = videoRef.current;
      if (videoReady && video && Number.isFinite(video.duration) && video.duration > 0) {
        setProgress((video.currentTime / video.duration) * 100);
      } else if (!videoReady) {
        setProgress((prev) => {
          const next = prev + (dt / SIMULATED_DURATION_SEC) * 100;
          return next >= 100 ? next - 100 : next;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, videoReady]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (video && videoReady) {
      if (video.paused) {
        video.play().catch(() => {});
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleSelectStep = (stepIndex: number) => {
    const targetPercent = (stepIndex / escrowSteps.length) * 100;
    setProgress(targetPercent);

    const video = videoRef.current;
    if (video && videoReady && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = (stepIndex / escrowSteps.length) * video.duration;
    }
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    setProgress(pct);

    const video = videoRef.current;
    if (video && videoReady && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = (pct / 100) * video.duration;
    }
  };

  return (
    <div className="bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[24px] p-[20px] sm:p-[28px] flex flex-col items-center gap-[28px] w-full">
      {/* iPhone Mockup Stage */}
      <div className="relative w-[220px] sm:w-[244px] h-[464px] sm:h-[514px] rounded-[36px] sm:rounded-[40px] bg-[#161618] p-[7px] sm:p-[8px] shadow-[0_24px_48px_-20px_rgba(15,23,42,0.3)] ring-1 ring-black/15 shrink-0">
        {/* Dynamic Island */}
        <div
          aria-hidden="true"
          className="absolute top-[15px] left-1/2 -translate-x-1/2 w-[72px] h-[20px] rounded-full bg-black z-20"
        />

        {/* Phone Screen */}
        <div className="relative size-full rounded-[32px] overflow-hidden bg-white">
          {/* Poster Fallback */}
          <img
            src="/assets/handynaija/escrow-poster.png"
            alt="HandyNaija Milestone Escrow screen"
            className="absolute inset-0 size-full object-cover"
          />

          {/* Looping Video (drop file at public/videos/escrow-loop.mp4) */}
          <video
            ref={videoRef}
            src={ESCROW_VIDEO_SRC}
            poster="/assets/handynaija/escrow-poster.png"
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoReady(false)}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (v.duration > 0) {
                setProgress((v.currentTime / v.duration) * 100);
              }
            }}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
              videoReady ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        </div>
      </div>

      {/* Controls Bar + Progress + Dynamic Step Caption */}
      <div className="w-full flex flex-col gap-[14px]">
        <div className="flex flex-wrap items-center gap-[8px]">
          {/* Play / Pause Circular Button */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause escrow preview" : "Play escrow preview"}
            className="bg-gradient-to-b from-black to-[#444444] border border-[#646464] rounded-full size-[32px] flex items-center justify-center shrink-0 text-white hover:brightness-110 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
                <rect x="2" y="1.5" width="3" height="9" rx="0.8" />
                <rect x="7" y="1.5" width="3" height="9" rx="0.8" />
              </svg>
            ) : (
              <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" className="translate-x-[0.5px]">
                <path d="M2.5 1.8a.6.6 0 0 1 .9-.52l7 4.2a.6.6 0 0 1 0 1.04l-7 4.2a.6.6 0 0 1-.9-.52V1.8Z" />
              </svg>
            )}
          </button>

          {/* 3 Interactive Stepper Pills */}
          {escrowSteps.map((step, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStep(idx)}
                className={`inline-flex items-center gap-[6px] px-[12px] py-[5px] rounded-full text-[14px] leading-[1.4] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-b from-black to-[#444444] border border-[#646464] text-white shadow-xs"
                    : "bg-transparent border border-transparent text-[#57534e] hover:bg-[#e5e1d8]/80 hover:text-[#0f172a]"
                }`}
              >
                <span
                  className={`size-[16px] rounded-full inline-flex items-center justify-center text-[10px] font-semibold ${
                    isActive
                      ? "bg-white text-[#0f172a]"
                      : "bg-[#78716c]/20 text-[#57534e]"
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="whitespace-nowrap">{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Progress Bar */}
        <div
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          onClick={handleProgressBarClick}
          className="w-full h-[4px] bg-[#fbf9f5] rounded-full overflow-hidden cursor-pointer"
        >
          <div
            className="h-full rounded-full transition-[width] duration-100 ease-linear"
            style={{
              width: `${progress}%`,
              backgroundImage:
                "linear-gradient(270deg, rgb(0, 0, 0) 0%, rgb(68, 68, 68) 100%)",
            }}
          />
        </div>

        {/* Active Step Description */}
        <p className="text-[14px] leading-[1.55] text-[#57534e] max-w-[700px] min-h-[44px]">
          {escrowSteps[activeStepIndex].description}
        </p>
      </div>
    </div>
  );
}
