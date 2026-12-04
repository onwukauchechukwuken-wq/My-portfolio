"use client";

import { useRef, useState } from "react";

interface CoreFlowItem {
  id: number;
  title: string;
  description: string;
  videoSrc: string;
  posterSrc: string;
}

const coreFlows: CoreFlowItem[] = [
  {
    id: 1,
    title: "Booking a Service",
    description:
      "Homeowners pick a vetted pro, schedule an arrival window, attach site photos, and lock a deductible inspection deposit in escrow via card.",
    videoSrc: "/videos/flow-1.mp4",
    posterSrc: "/assets/Select%20Pro%20Img.png",
  },
  {
    id: 2,
    title: "Vetted Pro Selection",
    description:
      "Categories surface verified technicians ranked by proximity, completed jobs, and transparent starting rates so users compare credentials at a glance.",
    videoSrc: "/videos/flow-2.mp4",
    posterSrc: "/assets/Select%20Pro%20Img.png",
  },
  {
    id: 3,
    title: "Dual-Rail Escrow Checkout",
    description:
      "Homeowners lock their service fee in escrow via card or instant bank transfer, protecting their money while guaranteeing the artisan's trip.",
    videoSrc: "/videos/flow-3.mp4",
    posterSrc: "/assets/handynaija/escrow-poster.png",
  },
  {
    id: 4,
    title: "Live Tracking & Fund Release",
    description:
      "Both sides track active job milestones in real time until the homeowner taps a single button to release payout upon completion.",
    videoSrc: "/videos/flow-4.mp4",
    posterSrc: "/assets/handynaija/escrow-poster.png",
  },
  {
    id: 5,
    title: "Post-Job Review Loop",
    description:
      "Completed bookings prompt immediate ratings on workmanship and punctuality, feeding verified reviews back into artisan profiles for future clients.",
    videoSrc: "/videos/flow-5.mp4",
    posterSrc: "/assets/Select%20Pro%20Img.png",
  },
];

export default function CoreFlowsSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoReadyMap, setVideoReadyMap] = useState<Record<number, boolean>>({});
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeFlow = coreFlows[activeIndex];
  const isCurrentVideoReady = Boolean(videoReadyMap[activeFlow.id]);

  const handleSelectFlow = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (video && isCurrentVideoReady) {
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

  const handleRestart = () => {
    const video = videoRef.current;
    if (video && isCurrentVideoReady) {
      video.currentTime = 0;
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <div className="w-full flex flex-col lg:flex-row items-start gap-10 lg:gap-[50px]">
      {/* Left 5 Interactive Flow Items */}
      <div className="w-full lg:w-[434px] shrink-0 flex flex-col gap-[16px]">
        {coreFlows.map((flow, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={flow.id}
              type="button"
              onClick={() => handleSelectFlow(idx)}
              className={`group text-left w-full flex flex-col gap-[6px] p-[12px] -mx-[12px] rounded-[12px] transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#f0ede7]/70"
                  : "hover:bg-[#f0ede7]/40"
              }`}
            >
              <div className="flex items-center gap-[8px]">
                <span
                  className={`text-[16px] leading-[1.5] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[#0f172a]"
                      : "text-[#78716c] group-hover:text-[#0f172a]"
                  }`}
                >
                  {flow.title}
                </span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className={`shrink-0 transition-all duration-200 ${
                    isActive
                      ? "text-[#0f172a] translate-x-0.5"
                      : "text-[#78716c] group-hover:text-[#0f172a] group-hover:translate-x-0.5"
                  }`}
                >
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p
                className={`text-[14px] leading-[1.5] transition-colors duration-200 ${
                  isActive
                    ? "text-[#0f172a]/85"
                    : "text-[#78716c]"
                }`}
              >
                {flow.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Right Phone Mockup Stage */}
      <div className="w-full flex-1 h-[460px] sm:h-[540px] lg:h-[568px] bg-[#f0ede7] border border-[rgba(120,119,116,0.4)] rounded-[24px] relative overflow-hidden flex items-start justify-center pt-[24px] sm:pt-[28px]">
        {/* Top-Right Playback Controls */}
        <div className="absolute top-[18px] right-[18px] z-20 flex items-center gap-[8px]">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause flow video" : "Play flow video"}
            className="bg-gradient-to-b from-black to-[#444444] border border-[#646464] rounded-full size-[30px] flex items-center justify-center text-white hover:brightness-110 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                <rect x="2" y="1.5" width="3" height="9" rx="0.8" />
                <rect x="7" y="1.5" width="3" height="9" rx="0.8" />
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" className="translate-x-[0.5px]">
                <path d="M2.5 1.8a.6.6 0 0 1 .9-.52l7 4.2a.6.6 0 0 1 0 1.04l-7 4.2a.6.6 0 0 1-.9-.52V1.8Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            aria-label="Restart flow video"
            className="bg-gradient-to-b from-black to-[#444444] border border-[#646464] rounded-full size-[30px] flex items-center justify-center text-white hover:brightness-110 transition-all cursor-pointer"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>

        {/* iPhone Bezel Mockup */}
        <div className="relative w-[244px] sm:w-[290px] lg:w-[308px] h-[520px] sm:h-[600px] lg:h-[630px] rounded-[38px] sm:rounded-[46px] bg-[#161618] p-[8px] sm:p-[9px] shadow-[0_24px_50px_-20px_rgba(15,23,42,0.3)] ring-1 ring-black/15">
          {/* Dynamic Island */}
          <div
            aria-hidden="true"
            className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[84px] h-[22px] rounded-full bg-black z-20"
          />

          <div className="relative size-full rounded-[38px] overflow-hidden bg-white">
            {/* Poster Fallback */}
            <img
              src={activeFlow.posterSrc}
              alt={activeFlow.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-top"
            />

            {/* Only mount the currently selected flow video; preload metadata only */}
            <video
              key={activeFlow.videoSrc}
              ref={videoRef}
              src={activeFlow.videoSrc}
              poster={activeFlow.posterSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onLoadedData={() =>
                setVideoReadyMap((prev) => ({ ...prev, [activeFlow.id]: true }))
              }
              onError={() =>
                setVideoReadyMap((prev) => ({ ...prev, [activeFlow.id]: false }))
              }
              className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
                isCurrentVideoReady ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
