"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ResolvedCustomerStory } from "@/data/customerStories";

type FeaturedCustomerStoryProps = {
  story: ResolvedCustomerStory;
};

export function FeaturedCustomerStory({ story }: FeaturedCustomerStoryProps) {
  const isLocalCutout = story.product.image.startsWith("/images/products/");

  return (
    <aside className="flex h-full flex-col justify-between rounded-[22px] bg-[#48202B] p-7 text-[#F7EBDD] sm:p-9">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-manrope text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C69A83]">
            CUSTOMER STORY
          </span>
          {story.isDemo && (
            <span className="rounded-full border border-[#F7EBDD]/20 bg-[#351018]/60 px-3 py-0.5 font-manrope text-[10px] font-medium text-[#F7EBDD]/80">
              Demo Placeholder
            </span>
          )}
        </div>

        <blockquote className="mt-6 font-instrument text-[24px] leading-[1.32] text-[#F7EBDD] sm:text-[28px]">
          &ldquo;{story.quote}&rdquo;
        </blockquote>

        <div className="mt-6">
          <div className="font-manrope text-[14px] font-semibold text-[#F7EBDD]">
            {story.displayName}
          </div>
          <div className="mt-0.5 font-manrope text-[12px] text-[#C69A83]">
            {story.roleLabel}
          </div>
        </div>
      </div>

      <Link
        href={`/products/${story.product.id}`}
        className="group mt-8 flex items-center gap-3.5 rounded-2xl border border-[#F7EBDD]/15 bg-[#351018]/55 p-3.5 transition-colors hover:border-[#F7EBDD]/35 hover:bg-[#351018]/80"
      >
        <div className="flex h-14 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F8F3F5] p-1.5">
          <img
            src={story.product.image}
            alt={story.product.name}
            className={`h-full w-full ${
              isLocalCutout ? "object-contain" : "object-cover rounded-lg"
            }`}
          />
        </div>
        <div className="min-w-0 flex-1">
          <span className="block font-manrope text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C69A83]">
            Featured Essential
          </span>
          <span className="mt-0.5 block truncate font-manrope text-[13.5px] font-semibold text-[#F7EBDD]">
            {story.product.name}
          </span>
        </div>
        <ArrowRight
          size={16}
          className="shrink-0 text-[#C69A83] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#F7EBDD]"
        />
      </Link>
    </aside>
  );
}
