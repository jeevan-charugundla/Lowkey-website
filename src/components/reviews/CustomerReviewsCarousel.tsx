"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import type { ResolvedCustomerStory } from "@/data/customerStories";
import { CustomerReviewCard } from "./CustomerReviewCard";

type CustomerReviewsCarouselProps = {
  stories: ResolvedCustomerStory[];
};

export function CustomerReviewsCarousel({
  stories,
}: CustomerReviewsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = stories.length;
  if (total === 0) return null;

  const safeIndex = activeIndex % total;
  const visibleCount = Math.min(3, total);

  const visibleStories = Array.from({ length: visibleCount }).map((_, offset) => {
    const idx = (safeIndex + offset) % total;
    return { story: stories[idx], globalIdx: idx };
  });

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  return (
    <div
      className="mt-8"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Desktop & Tablet: 3 alternating cards */}
      <div className="hidden gap-5 md:grid md:grid-cols-3">
        {visibleStories.map(({ story, globalIdx }) => (
          <CustomerReviewCard
            key={`${story.id}-${globalIdx}`}
            story={story}
            variant={globalIdx % 2 === 1 ? "burgundy" : "blush"}
          />
        ))}
      </div>

      {/* Mobile: 1 card at a time */}
      <div className="md:hidden">
        {visibleStories[0] && (
          <CustomerReviewCard
            story={visibleStories[0].story}
            variant={visibleStories[0].globalIdx % 2 === 1 ? "burgundy" : "blush"}
          />
        )}
      </div>

      {/* Controls & Pagination */}
      {total > 1 && (
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous customer story"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#570819]/25 bg-[#FFFCF7] text-[#570819] transition-colors hover:bg-[#570819] hover:text-[#F7EBDD]"
          >
            <ChevronLeft size={18} />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Customer story slides"
          >
            {stories.map((item, index) => {
              const isCurrent = index === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View story ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-6 bg-[#570819]"
                      : "w-2 bg-[#C69A83]/60 hover:bg-[#570819]/50"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next customer story"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#570819]/25 bg-[#FFFCF7] text-[#570819] transition-colors hover:bg-[#570819] hover:text-[#F7EBDD]"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
