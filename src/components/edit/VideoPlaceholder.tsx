"use client";

import { Play } from "lucide-react";

type VideoPlaceholderProps = {
  labelNumber: string;
  category: string;
  isActive: boolean;
};

export function VideoPlaceholder({
  labelNumber,
  category,
  isActive,
}: VideoPlaceholderProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#351820]/90 p-5 text-[#F7EBDD]">
      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span className="font-manrope text-[11px] font-semibold tracking-[0.14em] text-[#C69A83]">
          {labelNumber}
        </span>
        <span className="h-3 w-px bg-[#F7EBDD]/20" aria-hidden="true" />
        <span className="font-manrope text-[10px] font-medium uppercase tracking-[0.16em] text-[#F7EBDD]/75">
          {category}
        </span>
      </div>

      <div
        className={`flex items-center justify-center rounded-full border border-[#F7EBDD]/30 bg-[#48202B]/70 text-[#F7EBDD] transition-transform duration-300 ${
          isActive ? "h-14 w-14" : "h-12 w-12"
        }`}
      >
        <Play size={isActive ? 20 : 17} className="ml-0.5 fill-current" />
      </div>

      <span className="mt-3 font-manrope text-[11px] tracking-[0.06em] text-[#F7EBDD]/60">
        Reel preview
      </span>
    </div>
  );
}
