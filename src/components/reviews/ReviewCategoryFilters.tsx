"use client";

import type { StoryCategory } from "@/data/customerStories";

const CATEGORIES: StoryCategory[] = ["All Stories", "Skincare", "Healthcare"];

type ReviewCategoryFiltersProps = {
  activeCategory: StoryCategory;
  onSelect: (category: StoryCategory) => void;
};

export function ReviewCategoryFilters({
  activeCategory,
  onSelect,
}: ReviewCategoryFiltersProps) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2.5"
      role="tablist"
      aria-label="Filter customer stories"
    >
      {CATEGORIES.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`rounded-full border px-4 py-1.5 font-manrope text-[12px] font-semibold transition-colors ${
              isActive
                ? "border-[#570819] bg-[#570819] text-[#F7EBDD]"
                : "border-[#570819]/20 bg-[#FFFCF7] text-[#351018]/80 hover:border-[#570819]/45 hover:text-[#570819]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
