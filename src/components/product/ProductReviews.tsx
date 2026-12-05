"use client";

import { Star } from "lucide-react";

type ProductReviewsProps = {
  rating: number;
  reviewsCount: number;
  productName: string;
};

export function ProductReviews({
  rating,
  reviewsCount,
  productName,
}: ProductReviewsProps) {
  if (reviewsCount <= 0) return null;

  return (
    <section id="reviews" className="scroll-mt-24 py-4">
      <div className="grid items-center gap-6 rounded-[24px] border border-[#E8DCE0] bg-[#FFFCF7] p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="font-manrope text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#570819]">
            CUSTOMER REVIEWS
          </span>
          <h2 className="mt-1.5 font-instrument text-[28px] font-normal text-[#351018] sm:text-[32px]">
            Community rating.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-6 lg:col-span-8">
          <div className="flex items-center gap-4 rounded-2xl bg-[#570819] px-6 py-4 text-[#F7EBDD]">
            <span className="font-instrument text-[40px] leading-none">
              {rating.toFixed(1)}
            </span>
            <div>
              <div className="flex items-center gap-1 text-[#F7EBDD]">
                <Star size={14} fill="#F7EBDD" strokeWidth={0} />
                <Star size={14} fill="#F7EBDD" strokeWidth={0} />
                <Star size={14} fill="#F7EBDD" strokeWidth={0} />
                <Star size={14} fill="#F7EBDD" strokeWidth={0} />
                <Star size={14} fill="#F7EBDD" strokeWidth={0} />
              </div>
              <span className="mt-1 block font-manrope text-[12px] text-[#F7EBDD]/80">
                Based on {reviewsCount} verified ratings
              </span>
            </div>
          </div>

          <p className="max-w-md font-manrope text-[13.5px] leading-relaxed text-[#351018]/75">
            {productName} holds an average rating of {rating.toFixed(1)} out of
            5 across {reviewsCount} customer ratings. Written customer reviews
            will appear here as they are published.
          </p>
        </div>
      </div>
    </section>
  );
}
