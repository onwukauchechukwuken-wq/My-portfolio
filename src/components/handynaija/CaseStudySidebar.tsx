"use client";

import { useEffect, useState } from "react";

const tocItems = [
  { id: "overview", label: "Overview" },
  { id: "the-problem", label: "The Problem" },
  { id: "insights", label: "Insights" },
  { id: "users", label: "Users" },
  { id: "user-flow", label: "User Flow" },
  { id: "structured-scoping", label: "Structured Scoping" },
  { id: "select-pro", label: "Select Pro" },
  { id: "milestone-escrow", label: "Milestone Escrow" },
  { id: "core-flows", label: "Core Flows" },
  { id: "brand-guidelines", label: "Brand Guidelines" },
  { id: "what-i-learned", label: "What I Learned" },
];

export default function CaseStudySidebar() {
  const [activeId, setActiveId] = useState("overview");

  useEffect(() => {
    const sections = tocItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label="Case Study Contents"
      className="hidden xl:flex flex-col gap-[6px] sticky top-[110px] w-[148px] shrink-0 self-start"
    >
      {tocItems.map((item) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleJump(item.id)}
            className={`text-left px-[10px] py-[6px] text-[14px] leading-[1.4] border-l transition-all duration-200 cursor-pointer ${
              isActive
                ? "border-[#0f172a] text-[#0f172a] font-medium"
                : "border-transparent text-[#57534e] hover:text-[#0f172a] hover:border-[#787774]/40"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </aside>
  );
}
