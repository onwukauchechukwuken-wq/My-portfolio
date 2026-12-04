"use client";

import { useEffect, useRef, useState } from "react";

const ESCROW_VIDEO_SRC = "/videos/escrow-loop.mp4";
const FALLBACK_DURATION_SEC = 15.36;

interface EscrowStep {
  id: number;
  label: string;
  startTime: number;
  description: string;
}

const escrowSteps: EscrowStep[] = [
  {
    id: 0,
    label: "Funds locked",
    startTime: 0.0,
    description:
      "Before the artisan leaves for the job, the homeowner locks the agreed fee in escrow—protecting the homeowner's money while guaranteeing the artisan won't waste transport fare across Lagos traffic.",
  },
  {
    id: 1,
    label: "Marked complete",
    startTime: 6.8,
    description:
      "Once the job is finished on-site, the booking status updates to Completed—signaling the homeowner to inspect the work before any payout moves.",
  },
  {
    id: 2,
    label: "One-tap release",
    startTime: 9.0,
    description:
      "With a single confirmation tap, the homeowner approves the completed repair and releases escrow payout straight to the artisan's wallet with zero friction.",
  },
];

function getStepIndexForTime(timeSec: number): number {
  if (timeSec < 6.8) return 0;
  if (timeSec < 9.0) return 1;
  return 2;
}

export default function MilestoneEscrowPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(FALLBACK_DURATION_SEC);
  const [videoFailed, setVideoFailed] = useState(false);

  const activeStepIndex = getStepIndexForTime(currentTime);
  const progress =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  // Sync initial state on mount in case <video> already loaded before React hydrated
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Number.isFinite(video.duration) && video.duration > 0) {
      setDuration(video.duration);
    }
    setCurrentTime(video.currentTime || 0);

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(true);
    }
  }, []);

  // Smooth 60fps progress sync with real <video> (or simulated fallback if video fails to load)
  useEffect(() => {
    if (!isPlaying) return;

    let rafId = 0;
    let lastTick = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTick) / 1000;
      lastTick = now;

      const video = videoRef.current;
      if (
        !videoFailed &&
        video &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        setDuration(video.duration);
        setCurrentTime(video.currentTime);
      } else if (videoFailed) {
        setCurrentTime((prev) => {
          const next = prev + dt;
          return next >= FALLBACK_DURATION_SEC
            ? next - FALLBACK_DURATION_SEC
            : next;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, videoFailed]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (video && !videoFailed) {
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
    const targetTime = escrowSteps[stepIndex]?.startTime ?? 0;
    setCurrentTime(targetTime);

    const video = videoRef.current;
    if (video && !videoFailed) {
      video.currentTime = targetTime;
      video.play().catch(() => {});
    }
    setIsPlaying(true);
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const video = videoRef.current;
    const totalDuration =
      video && !videoFailed && Number.isFinite(video.duration) && video.duration > 0
        ? video.duration
        : duration;
    const targetTime = ratio * totalDuration;

    setCurrentTime(targetTime);
    if (video && !videoFailed) {
      video.currentTime = targetTime;
    }
  };

  return (
    <div className="bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[24px] p-[20px] sm:p-[28px] flex flex-col items-center gap-[28px] w-full">
      {/* iPhone Mockup Stage */}
      <div className="relative w-[224px] sm:w-[248px] h-[472px] sm:h-[522px] rounded-[44px] bg-[#161618] p-[8px] shadow-[0_24px_48px_-20px_rgba(15,23,42,0.3)] ring-1 ring-black/15 shrink-0">
        {/* Phone Screen (concentric 36px inner radius, dark base to prevent edge gaps) */}
        <div className="relative size-full rounded-[36px] overflow-hidden bg-black">
          {videoFailed ? (
            <img
              src="/assets/handynaija/escrow-poster.png"
              alt="HandyNaija Milestone Escrow screen"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover rounded-[36px]"
            />
          ) : (
            <video
              ref={videoRef}
              src={ESCROW_VIDEO_SRC}
              poster="/assets/handynaija/escrow-poster.png"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => {
                const v = e.currentTarget;
                if (Number.isFinite(v.duration) && v.duration > 0) {
                  setDuration(v.duration);
                }
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoFailed(true)}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (Number.isFinite(v.duration) && v.duration > 0) {
                  setDuration(v.duration);
                  setCurrentTime(v.currentTime);
                }
              }}
              onSeeked={(e) => {
                setCurrentTime(e.currentTarget.currentTime);
              }}
              className="absolute inset-0 size-full object-cover scale-[1.015] rounded-[36px]"
            />
          )}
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
            className="bg-neutral-900 border border-neutral-700 rounded-full size-[32px] flex items-center justify-center shrink-0 text-white hover:bg-neutral-800 transition-colors cursor-pointer"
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
                    ? "bg-neutral-900 border border-neutral-800 text-white shadow-xs"
                    : "bg-transparent border border-transparent text-[#57534e] hover:bg-[#e5e1d8]/80 hover:text-[#0f172a]"
                }`}
              >
                <span
                  className={`size-[16px] rounded-full inline-flex items-center justify-center text-[10px] font-semibold ${
                    isActive
                      ? "bg-white text-neutral-900"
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
            className="h-full rounded-full bg-neutral-900"
            style={{
              width: `${progress}%`,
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
