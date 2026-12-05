"use client";

import { useMemo } from "react";
import { resolveEditVideos, type EditVideoEntry } from "@/data/editVideos";
import { VideoCarousel } from "./VideoCarousel";

type LowkeyEditSectionProps = {
  entries?: EditVideoEntry[];
};

export function LowkeyEditSection({ entries }: LowkeyEditSectionProps) {
  const videos = useMemo(() => resolveEditVideos(entries), [entries]);

  return (
    <section
      id="shop"
      aria-label="THE LOWKEY EDIT"
      className="w-full overflow-hidden bg-[#48202B] py-16 text-[#F7EBDD] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <header className="mx-auto max-w-[600px] text-center">
          <div className="flex items-center justify-center gap-3.5">
            <span className="h-px w-8 bg-[#C69A83]/50" aria-hidden="true" />
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C69A83]">
              THE LOWKEY EDIT
            </span>
            <span className="h-px w-8 bg-[#C69A83]/50" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-manrope text-[32px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#F7EBDD] sm:text-[42px] lg:text-[48px]">
            Your everyday care,{" "}
            <span className="font-instrument text-[1.08em] font-normal italic tracking-[-0.01em] text-[#F7EBDD]">
              in action.
            </span>
          </h2>

          <p className="mt-3.5 font-manrope text-[14px] font-normal leading-[1.7] text-[#F7EBDD]/80 sm:text-[15px]">
            Real routines, real products, and little moments of self-care.
          </p>
        </header>

        <VideoCarousel videos={videos} />
      </div>
    </section>
  );
}
