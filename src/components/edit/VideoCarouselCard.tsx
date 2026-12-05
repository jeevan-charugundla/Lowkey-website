"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import type { ResolvedEditVideo } from "@/data/editVideos";
import { VideoPlaceholder } from "./VideoPlaceholder";
import { VideoProductLabel } from "./VideoProductLabel";

export type CardSlot = "far-left" | "left" | "center" | "right" | "far-right";

type VideoCarouselCardProps = {
  item: ResolvedEditVideo;
  slot: CardSlot;
  onSelect: () => void;
};

export function VideoCarouselCard({
  item,
  slot,
  onSelect,
}: VideoCarouselCardProps) {
  const isCenter = slot === "center";
  const isFar = slot === "far-left" || slot === "far-right";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const hasVideo = Boolean(item.videoSrc && item.videoSrc.trim().length > 0);

  function handleVideoToggle() {
    if (!isCenter) {
      onSelect();
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: isCenter ? 0.96 : 0.9 }}
      animate={{
        opacity: isCenter ? 1 : isFar ? 0.34 : 0.85,
        scale: 1,
      }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className={`flex shrink-0 flex-col items-center transition-all duration-500 ease-out ${
        isCenter
          ? "z-30 w-[250px] sm:w-[265px] lg:w-[276px] xl:w-[300px]"
          : isFar
            ? "z-10 hidden w-[146px] cursor-pointer lg:flex xl:w-[162px]"
            : "z-20 w-[188px] cursor-pointer sm:w-[205px] lg:w-[214px] xl:w-[232px]"
      }`}
    >
      <div
        onClick={!isCenter ? onSelect : undefined}
        role={!isCenter ? "button" : undefined}
        tabIndex={!isCenter ? 0 : undefined}
        aria-label={!isCenter ? `Focus ${item.product.name} video` : undefined}
        onKeyDown={
          !isCenter
            ? (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect();
                }
              }
            : undefined
        }
        className={`relative aspect-[9/16] w-full overflow-hidden rounded-[20px] border transition-all duration-500 ${
          isCenter
            ? "border-[#F7EBDD]/25 shadow-[0_24px_54px_rgba(18,5,9,0.45)]"
            : "border-[#F7EBDD]/12 shadow-[0_14px_30px_rgba(18,5,9,0.28)] hover:border-[#F7EBDD]/25"
        }`}
      >
        {hasVideo ? (
          <div className="relative h-full w-full bg-[#351820]">
            <video
              ref={videoRef}
              src={item.videoSrc}
              poster={item.posterSrc || undefined}
              playsInline
              controls={isCenter && playing}
              onEnded={() => setPlaying(false)}
              className="h-full w-full object-cover"
            />
            {(!playing || !isCenter) && (
              <button
                type="button"
                aria-label={
                  isCenter
                    ? `Play ${item.product.name} video`
                    : `Select ${item.product.name} video`
                }
                onClick={handleVideoToggle}
                className="absolute inset-0 flex items-center justify-center bg-[#351820]/25 transition-colors hover:bg-[#351820]/15"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F7EBDD]/40 bg-[#351820]/70 text-[#F7EBDD]">
                  <Play size={18} className="ml-0.5 fill-current" />
                </span>
              </button>
            )}
          </div>
        ) : (
          <VideoPlaceholder
            labelNumber={item.labelNumber}
            category={item.category}
            isActive={isCenter}
          />
        )}
      </div>

      <VideoProductLabel product={item.product} isActive={isCenter} />
    </motion.article>
  );
}
