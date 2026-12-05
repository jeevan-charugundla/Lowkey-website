"use client";

import { useMemo, useState } from "react";
import {
  resolveCustomerStories,
  type StoryCategory,
} from "@/data/customerStories";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { CustomerReviewsCarousel } from "./CustomerReviewsCarousel";
import { FeaturedCustomerStory } from "./FeaturedCustomerStory";
import { ReviewCategoryFilters } from "./ReviewCategoryFilters";

export function CustomerStoriesPage() {
  const allStories = useMemo(() => resolveCustomerStories(), []);
  const [activeCategory, setActiveCategory] =
    useState<StoryCategory>("All Stories");

  const filteredStories = useMemo(() => {
    if (activeCategory === "All Stories") return allStories;
    return allStories.filter((story) => story.category === activeCategory);
  }, [allStories, activeCategory]);

  const featuredStory = allStories[0];

  return (
    <section
      id="story"
      aria-label="Customer Stories and Reviews"
      className="w-full bg-[#F8F3F5] py-16 text-[#351018] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Customer Stories Hero Intro */}
        <header className="mx-auto max-w-[660px] text-center">
          <span className="inline-block font-manrope text-[13px] font-bold uppercase tracking-[0.22em] text-[#570819] sm:text-[14px] lg:text-[15px]">
            REAL STORIES, REAL ROUTINES
          </span>
          <h2 className="mt-2.5 font-manrope text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#351018] sm:text-[32px] lg:text-[36px]">
            A little care. A little more confidence.
          </h2>
          <p className="mt-3 font-manrope text-[14px] leading-[1.7] text-[#351018]/80 sm:text-[15px]">
            Hear from our customers about their everyday care with LOWKEY.
          </p>
        </header>

        {/* Featured Before/After Slider + Burgundy Testimonial Card */}
        {featuredStory && (
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <BeforeAfterSlider />
            </div>
            <div className="lg:col-span-6">
              <FeaturedCustomerStory story={featuredStory} />
            </div>
          </div>
        )}

        {/* Category Filters + Alternating Review Cards Carousel */}
        <div className="mt-12 sm:mt-14">
          <ReviewCategoryFilters
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
          <CustomerReviewsCarousel
            key={activeCategory}
            stories={filteredStories}
          />
        </div>
      </div>
    </section>
  );
}
