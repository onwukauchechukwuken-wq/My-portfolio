"use client";

import { useEffect, useRef, useState } from "react";

interface MaskRevealProps {
  children: React.ReactNode;
  variant?: "text" | "media";
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

export default function MaskReveal({
  children,
  variant = "text",
  delay = 0,
  duration,
  immediate = false,
  className = "",
}: MaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    if (immediate) {
      const raf = requestAnimationFrame(() => {
        setRevealed(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const resolvedDuration = duration ?? (variant === "media" ? 780 : 680);

  return (
    <div
      ref={ref}
      data-mask-variant={variant}
      data-revealed={revealed ? "true" : "false"}
      className={`mask-reveal mask-reveal-${variant} ${className}`}
      style={
        {
          "--mask-delay": `${delay}ms`,
          "--mask-duration": `${resolvedDuration}ms`,
        } as React.CSSProperties
      }
    >
      <div className="mask-reveal-inner">{children}</div>
    </div>
  );
}
