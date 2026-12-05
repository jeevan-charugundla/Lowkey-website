"use client";

import { useRef, useState } from "react";
import type { ResolvedEditVideo } from "@/data/editVideos";
import {
  CarouselArrowButton,
  CarouselPagination,
} from "./CarouselNavigation";
import { VideoCarouselCard } from "./VideoCarouselCard";

type VideoCarouselProps = {
  videos: ResolvedEditVideo[];
};

export function VideoCarousel({ videos }: VideoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = videos.length;
  if (total === 0) return null;

  const farPrevIndex = (activeIndex - 2 + total) % total;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const farNextIndex = (activeIndex + 2) % total;

  const goFarPrev = () => setActiveIndex((prev) => (prev - 2 + total) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goFarNext = () => setActiveIndex((prev) => (prev + 2) % total);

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

  const farLeftVideo = videos[farPrevIndex];
  const leftVideo = videos[prevIndex];
  const centerVideo = videos[activeIndex];
  const rightVideo = videos[nextIndex];
  const farRightVideo = videos[farNextIndex];

  return (
    <div
      className="mt-10 w-full sm:mt-12"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Desktop & Tablet: 5-card (desktop) / 3-card (tablet) centre-focused stage with outer fade */}
      <div className="mx-auto hidden max-w-[1320px] items-center justify-center gap-3 px-4 md:flex lg:gap-5">
        {total > 1 && <CarouselArrowButton direction="prev" onClick={goPrev} />}

        <div className="relative flex flex-1 items-center justify-center gap-3.5 overflow-hidden py-2 lg:gap-5">
          {/* Soft outer edge fade into #48202B */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-24 bg-gradient-to-r from-[#48202B] via-[#48202B]/70 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-24 bg-gradient-to-l from-[#48202B] via-[#48202B]/70 to-transparent lg:block"
          />

          {total > 4 && farLeftVideo && (
            <VideoCarouselCard
              key={`far-left-${farLeftVideo.id}`}
              item={farLeftVideo}
              slot="far-left"
              onSelect={goFarPrev}
            />
          )}

          {total > 2 && leftVideo && (
            <VideoCarouselCard
              key={`left-${leftVideo.id}`}
              item={leftVideo}
              slot="left"
              onSelect={goPrev}
            />
          )}

          {centerVideo && (
            <VideoCarouselCard
              key={`center-${centerVideo.id}`}
              item={centerVideo}
              slot="center"
              onSelect={() => {}}
            />
          )}

          {total > 1 && rightVideo && (
            <VideoCarouselCard
              key={`right-${rightVideo.id}`}
              item={rightVideo}
              slot="right"
              onSelect={goNext}
            />
          )}

          {total > 3 && farRightVideo && (
            <VideoCarouselCard
              key={`far-right-${farRightVideo.id}`}
              item={farRightVideo}
              slot="far-right"
              onSelect={goFarNext}
            />
          )}
        </div>

        {total > 1 && <CarouselArrowButton direction="next" onClick={goNext} />}
      </div>

      {/* Mobile: 1 dominant 9:16 card with subtle side peeks & accessible arrows */}
      <div className="relative flex items-center justify-center overflow-hidden px-3 md:hidden">
        {total > 2 && leftVideo && (
          <div
            aria-hidden="true"
            className="pointer-events-none -mr-14 scale-[0.76] opacity-40"
          >
            <VideoCarouselCard
              item={leftVideo}
              slot="left"
              onSelect={goPrev}
            />
          </div>
        )}

        <div className="relative z-20 flex items-center gap-2">
          {total > 1 && (
            <CarouselArrowButton direction="prev" onClick={goPrev} />
          )}
          {centerVideo && (
            <VideoCarouselCard
              key={`mobile-${centerVideo.id}`}
              item={centerVideo}
              slot="center"
              onSelect={() => {}}
            />
          )}
          {total > 1 && (
            <CarouselArrowButton direction="next" onClick={goNext} />
          )}
        </div>

        {total > 1 && rightVideo && (
          <div
            aria-hidden="true"
            className="pointer-events-none -ml-14 scale-[0.76] opacity-40"
          >
            <VideoCarouselCard
              item={rightVideo}
              slot="right"
              onSelect={goNext}
            />
          </div>
        )}
      </div>

      <CarouselPagination
        total={total}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />
    </div>
  );
}
