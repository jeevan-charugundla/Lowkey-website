"use client";

import { useState } from "react";

type ProductInformationTabsProps = {
  kind: "skincare" | "healthcare";
};

export function ProductInformationTabs({ kind }: ProductInformationTabsProps) {
  const tabs =
    kind === "healthcare"
      ? [
          { id: "overview", label: "Overview" },
          { id: "spotlight", label: "Key Features" },
          { id: "how-to-use", label: "How to Use" },
          { id: "details", label: "Specifications" },
          { id: "reviews", label: "Reviews" },
          { id: "faqs", label: "FAQs" },
        ]
      : [
          { id: "overview", label: "Overview" },
          { id: "spotlight", label: "Key Ingredients" },
          { id: "how-to-use", label: "How to Use" },
          { id: "details", label: "Details" },
          { id: "reviews", label: "Reviews" },
          { id: "faqs", label: "FAQs" },
        ];

  const [activeId, setActiveId] = useState(tabs[0].id);

  function handleTabClick(id: string) {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <div className="border-y border-[#E8DCE0] bg-[#F8F3F5]">
      <nav
        aria-label="Product sections"
        className="mx-auto flex max-w-[1200px] items-center gap-6 overflow-x-auto px-5 sm:justify-center sm:gap-10 sm:px-8"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabClick(tab.id)}
              className={`relative shrink-0 py-4 font-manrope text-[13px] transition-colors ${
                isActive
                  ? "font-semibold text-[#570819]"
                  : "font-medium text-[#351018]/70 hover:text-[#570819]"
              }`}
            >
              {tab.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#570819]"
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
