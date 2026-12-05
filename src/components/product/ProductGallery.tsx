"use client";

import { Expand, Heart, X } from "lucide-react";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  productName: string;
  tone: string;
  tag?: string;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
};

export function ProductGallery({
  images,
  productName,
  tone,
  tag,
  isWishlisted,
  onToggleWishlist,
}: ProductGalleryProps) {
  const gallery = images.length > 0 ? images : ["/images/products/face-wash.jpg"];
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeImage = gallery[activeIndex] ?? gallery[0];
  const isLocalCutout = activeImage.startsWith("/images/products/");

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
      {/* Thumbnail strip */}
      <div className="flex flex-row gap-2.5 overflow-x-auto pb-1 sm:flex-col sm:overflow-visible sm:pb-0">
        {gallery.map((img, idx) => {
          const isCurrent = idx === activeIndex;
          const isCutout = img.startsWith("/images/products/");
          return (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${productName} image ${idx + 1}`}
              style={{ background: tone }}
              className={`relative h-16 w-14 shrink-0 overflow-hidden rounded-xl border transition-all sm:h-20 sm:w-16 ${
                isCurrent
                  ? "border-[#570819] ring-1 ring-[#570819]"
                  : "border-[#E8DCE0] opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                className={`h-full w-full ${
                  isCutout ? "object-contain p-1.5" : "object-cover"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Main framed image */}
      <div
        style={{ background: tone }}
        className="relative flex aspect-[4/4.3] flex-1 items-center justify-center overflow-hidden rounded-[24px] border border-[#E8DCE0] shadow-[0_14px_34px_rgba(53,16,24,0.06)]"
      >
        <img
          src={activeImage}
          alt={productName}
          className={`h-full w-full transition-transform duration-500 hover:scale-[1.03] ${
            isLocalCutout ? "object-contain p-8 sm:p-10" : "object-cover"
          }`}
        />

        {tag && (
          <span className="absolute left-4 top-4 rounded-full bg-[#FFFCF7]/95 px-3.5 py-1 font-manrope text-[10px] font-semibold uppercase tracking-[0.14em] text-[#570819]">
            {tag}
          </span>
        )}

        <button
          type="button"
          onClick={onToggleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DCE0] bg-[#FFFCF7]/90 text-[#570819] transition-colors hover:bg-[#F2E7EA]"
        >
          <Heart size={18} fill={isWishlisted ? "#570819" : "none"} />
        </button>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`Zoom ${productName} image`}
          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DCE0] bg-[#FFFCF7]/90 text-[#570819] transition-colors hover:bg-[#F2E7EA]"
        >
          <Expand size={17} />
        </button>
      </div>

      {/* Lightbox zoom modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} zoomed image`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setZoomOpen(false);
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#351018]/65 p-4 backdrop-blur-sm"
        >
          <div className="relative flex max-h-[88vh] w-full max-w-2xl items-center justify-center overflow-hidden rounded-3xl border border-[#E8DCE0] bg-[#F8F3F5] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoomed image"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DCE0] bg-[#FFFCF7] text-[#570819]"
            >
              <X size={18} />
            </button>
            <img
              src={activeImage}
              alt={productName}
              className="max-h-[76vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
