"use client";

import { useEffect, useRef, useState } from "react";

export interface VideoChapterStep {
  id: number;
  label: string;
  startTime: number;
  description: string;
}

interface DesktopChapterVideoPlayerProps {
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
  durationSec?: number;
  steps: VideoChapterStep[];
}

export default function DesktopChapterVideoPlayer({
  videoSrc,
  posterSrc,
  posterAlt,
  durationSec = 15,
  steps,
}: DesktopChapterVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(durationSec);
  const [videoFailed, setVideoFailed] = useState(false);

  const activeStepIndex = (() => {
    for (let i = steps.length - 1; i >= 0; i--) {
      if (currentTime >= steps[i].startTime) return i;
    }
    return 0;
  })();

  const progress =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    if (Number.isFinite(video.duration) && video.duration > 0) {
      setDuration(video.duration);
    }
    setCurrentTime(video.currentTime || 0);

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [videoFailed]);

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
        video.duration > 0 &&
        video.readyState >= 2
      ) {
        setDuration(video.duration);
        setCurrentTime(video.currentTime);
      } else {
        setCurrentTime((prev) => {
          const next = prev + dt;
          return next >= durationSec ? next - durationSec : next;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, videoFailed, durationSec]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (video && !videoFailed && video.readyState >= 2) {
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
    const targetTime = steps[stepIndex]?.startTime ?? 0;
    setCurrentTime(targetTime);

    const video = videoRef.current;
    if (video && !videoFailed && video.readyState >= 2) {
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
    if (video && !videoFailed && video.readyState >= 2) {
      video.currentTime = targetTime;
    }
  };

  return (
    <div className="bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[24px] p-[16px] sm:p-[24px] flex flex-col items-center gap-[22px] w-full">
      {/* Desktop App Frame Stage */}
      <div className="relative w-full rounded-[14px] overflow-hidden border border-black/10 bg-white shadow-[0_20px_44px_-24px_rgba(15,23,42,0.22)]">
        {videoFailed ? (
          <img
            src={posterSrc}
            alt={posterAlt}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block"
          />
        ) : (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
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
            className="w-full h-auto block"
          />
        )}
      </div>

      {/* Controls Bar + Progress + Dynamic Step Caption (Matches Milestone Escrow) */}
      <div className="w-full flex flex-col gap-[14px]">
        <div className="flex flex-wrap items-center gap-[8px]">
          {/* Play / Pause Circular Button */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause flow preview" : "Play flow preview"}
            className="bg-neutral-900 border border-neutral-700 rounded-full size-[32px] flex items-center justify-center shrink-0 text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
                <rect x="2" y="1.5" width="3" height="9" rx="0.8" />
                <rect x="7" y="1.5" width="3" height="9" rx="0.8" />
              </svg>
            ) : (
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="currentColor"
                className="translate-x-[0.5px]"
              >
                <path d="M2.5 1.8a.6.6 0 0 1 .9-.52l7 4.2a.6.6 0 0 1 0 1.04l-7 4.2a.6.6 0 0 1-.9-.52V1.8Z" />
              </svg>
            )}
          </button>

          {/* Interactive Numbered Chapter Pills */}
          {steps.map((step, idx) => {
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
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Active Step Caption */}
        <p className="text-[14px] leading-[1.55] text-[#57534e] max-w-[740px] min-h-[44px]">
          {steps[activeStepIndex]?.description}
        </p>
      </div>
    </div>
  );
}
