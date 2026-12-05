"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type CarouselArrowProps = {
  direction: "prev" | "next";
  onClick: () => void;
};

export function CarouselArrowButton({ direction, onClick }: CarouselArrowProps) {
  const isPrev = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? "Previous video" : "Next video"}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F7EBDD]/25 bg-[#351820]/80 text-[#F7EBDD] transition-colors duration-200 hover:border-[#F7EBDD]/50 hover:bg-[#F8F0EA] hover:text-[#351820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69A83]"
    >
      {isPrev ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
    </button>
  );
}

type CarouselPaginationProps = {
  total: number;
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function CarouselPagination({
  total,
  activeIndex,
  onSelect,
}: CarouselPaginationProps) {
  if (total <= 1) return null;

  return (
    <div
      className="mt-8 flex items-center justify-center gap-2.5"
      role="tablist"
      aria-label="Video slides"
    >
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to video ${index + 1}`}
            onClick={() => onSelect(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              isActive
                ? "w-7 bg-[#F7EBDD]"
                : "w-2 bg-[#C69A83]/45 hover:bg-[#C69A83]/80"
            }`}
          />
        );
      })}
    </div>
  );
}
