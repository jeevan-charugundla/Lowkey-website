"use client";

import { useMemo } from "react";
import { EditorialHeading } from "@/components/EditorialHeading";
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
        <header className="mx-auto max-w-[760px] text-center">
          <div className="flex items-center justify-center gap-3.5">
            <span className="h-px w-8 bg-[#C69A83]/50" aria-hidden="true" />
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C69A83]">
              THE LOWKEY EDIT
            </span>
            <span className="h-px w-8 bg-[#C69A83]/50" aria-hidden="true" />
          </div>

          <EditorialHeading
            as="h2"
            align="center"
            tone="ivory"
            primary="Your everyday care,"
            accent="in action."
            underlineAccent
            className="mt-4"
          />

          <p className="mt-4 font-manrope text-[15px] font-normal leading-[1.7] text-[#F7EBDD]/80 sm:text-[16px]">
            Real routines, real products, and little moments of self-care.
          </p>
        </header>

        <VideoCarousel videos={videos} />
      </div>
    </section>
  );
}
