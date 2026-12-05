"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ResolvedCustomerStory } from "@/data/customerStories";

type CustomerReviewCardProps = {
  story: ResolvedCustomerStory;
  variant: "blush" | "burgundy";
};

export function CustomerReviewCard({
  story,
  variant,
}: CustomerReviewCardProps) {
  const isBurgundy = variant === "burgundy";
  const isImageCutout = story.image.startsWith("/images/products/");
  const isProductCutout = story.product.image.startsWith("/images/products/");

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-[22px] border p-5 transition-all duration-300 ${
        isBurgundy
          ? "border-[#48202B] bg-[#48202B] text-[#F7EBDD]"
          : "border-[#E8DCE0] bg-[#F2E7EA] text-[#351018]"
      }`}
    >
      <div>
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border ${
            isBurgundy
              ? "border-[#F7EBDD]/15 bg-[#351018]"
              : "border-[#E8DCE0] bg-[#FFFCF7]"
          }`}
        >
          <img
            src={story.image}
            alt={story.product.name}
            className={`h-full w-full ${
              isImageCutout ? "object-contain p-3" : "object-cover"
            }`}
          />
          {story.isDemo && (
            <span
              className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 font-manrope text-[10px] font-medium ${
                isBurgundy
                  ? "bg-[#351018]/80 text-[#F7EBDD]"
                  : "bg-[#F8F3F5]/90 text-[#351018]"
              }`}
            >
              Demo Preview
            </span>
          )}
        </div>

        <p
          className={`mt-4 font-manrope text-[13.5px] leading-[1.65] ${
            isBurgundy ? "text-[#F7EBDD]/90" : "text-[#351018]/85"
          }`}
        >
          &ldquo;{story.quote}&rdquo;
        </p>

        <div className="mt-4">
          <div
            className={`font-manrope text-[13px] font-semibold ${
              isBurgundy ? "text-[#F7EBDD]" : "text-[#570819]"
            }`}
          >
            {story.displayName}
          </div>
          <div
            className={`font-manrope text-[11px] ${
              isBurgundy ? "text-[#C69A83]" : "text-[#351018]/65"
            }`}
          >
            {story.category} · {story.roleLabel}
          </div>
        </div>
      </div>

      <Link
        href={`/products/${story.product.id}`}
        className={`mt-5 flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors ${
          isBurgundy
            ? "border-[#F7EBDD]/15 bg-[#351018]/50 hover:bg-[#351018]/85"
            : "border-[#E8DCE0] bg-[#FFFCF7] hover:border-[#570819]/30"
        }`}
      >
        <div className="flex h-9 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F8F3F5] p-1">
          <img
            src={story.product.image}
            alt={story.product.name}
            className={`h-full w-full ${
              isProductCutout ? "object-contain" : "object-cover rounded"
            }`}
          />
        </div>
        <span
          className={`min-w-0 flex-1 truncate font-manrope text-[12px] font-semibold ${
            isBurgundy ? "text-[#F7EBDD]" : "text-[#351018]"
          }`}
        >
          {story.product.name}
        </span>
        <ArrowRight
          size={14}
          className={isBurgundy ? "text-[#C69A83]" : "text-[#570819]"}
        />
      </Link>
    </article>
  );
}
