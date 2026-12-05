"use client";

import { Calendar, Heart, Leaf } from "lucide-react";

const VALUES = [
  {
    icon: Leaf,
    title: "Everyday care",
    description: "Reliable essentials for your daily routine.",
    featured: false,
  },
  {
    icon: Heart,
    title: "Thoughtful choices",
    description:
      "Carefully selected products that feel right for your everyday needs.",
    featured: true,
  },
  {
    icon: Calendar,
    title: "Made for real routines",
    description: "Practical, easy-to-use essentials for life as it is.",
    featured: false,
  },
] as const;

export function BrandValues() {
  return (
    <section
      aria-label="Our Values"
      className="w-full bg-[#F8F3F5] py-14 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1200px] gap-5 px-5 sm:px-8 md:grid-cols-3">
        {VALUES.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className={`rounded-[22px] border p-7 transition-transform duration-300 hover:-translate-y-1 ${
                item.featured
                  ? "border-[#570819] bg-[#570819] text-[#F7EBDD] shadow-[0_14px_34px_rgba(87,8,25,0.18)]"
                  : "border-[#E8DCE0] bg-[#F2E7EA] text-[#351018]"
              }`}
            >
              <Icon
                size={22}
                strokeWidth={1.6}
                className={item.featured ? "text-[#F7EBDD]" : "text-[#570819]"}
              />
              <h3
                className={`mt-4 font-instrument text-[26px] font-normal leading-snug ${
                  item.featured ? "text-[#F7EBDD]" : "text-[#570819]"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-2 font-manrope text-[13.5px] leading-[1.65] ${
                  item.featured ? "text-[#F7EBDD]/85" : "text-[#351018]/80"
                }`}
              >
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
