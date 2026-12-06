"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialHeading } from "@/components/EditorialHeading";

type CollectionCardItem = {
  title: string;
  description: string;
  image: string;
  href: string;
  staggered?: boolean;
};

const COLLECTION_CARDS: CollectionCardItem[] = [
  {
    title: "Face Wash",
    description: "A gentle cleanse to begin and end the day.",
    image: "/images/products/face-wash.jpg",
    href: "/collections/skincare?category=face-wash",
    staggered: false,
  },
  {
    title: "Face Serums",
    description: "Lightweight rituals for your daily glow.",
    image: "/images/products/vitamin-c-serum.jpg",
    href: "/collections/skincare?category=face-serum",
    staggered: true,
  },
  {
    title: "Moisturisers",
    description: "Everyday hydration, morning and night.",
    image: "/images/products/moisturizer.jpg",
    href: "/collections/skincare?category=moisturizer",
    staggered: false,
  },
  {
    title: "Healthcare Essentials",
    description: "Handy essentials for wellness at home.",
    image: "/images/products/thermometer.jpg",
    href: "/collections/healthcare",
    staggered: true,
  },
];

export function CollectionShowcase() {
  return (
    <section
      id="categories"
      aria-label="Explore Our Collection"
      className="w-full bg-[#F8F3F5] py-16 text-[#351018] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Centered Editorial Heading */}
        <header className="mx-auto max-w-[600px] text-center">
          <div className="flex items-center justify-center gap-3.5">
            <span className="h-px w-10 bg-[#C69A83]/70" aria-hidden="true" />
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-[#570819]">
              COLLECTIONS
            </span>
            <span className="h-px w-10 bg-[#C69A83]/70" aria-hidden="true" />
          </div>

          <EditorialHeading
            as="h2"
            align="center"
            tone="burgundy"
            primary="Explore"
            accent="the essentials."
            underlineAccent
            className="mt-3"
          />

          <p className="mt-3 font-manrope text-[14px] leading-[1.7] text-[#351018]/80 sm:text-[15px]">
            Find the little essentials that make everyday care feel special.
          </p>
        </header>

        {/* 4 Staggered Editorial Cards */}
        <div className="mt-10 grid grid-cols-2 items-start gap-3.5 sm:mt-12 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {COLLECTION_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group relative flex aspect-[3/4] w-full flex-col justify-end overflow-hidden rounded-[22px] bg-[#EADCD7] shadow-[0_14px_34px_rgba(53,16,24,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(87,8,25,0.16)] sm:rounded-[24px] ${
                card.staggered ? "sm:mt-6 lg:mt-10" : "mt-0"
              }`}
            >
              {/* Product Photography */}
              <div className="absolute inset-x-0 top-0 bottom-[26%] flex items-center justify-center p-4 sm:p-6">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Subtle bottom burgundy gradient for crisp text contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#351018] via-[#570819]/90 to-transparent transition-opacity duration-300 group-hover:opacity-95"
              />

              {/* Bottom Text & Action */}
              <div className="relative z-10 p-4 text-[#F7EBDD] sm:p-6">
                <h3 className="font-instrument text-[22px] font-normal leading-[1.12] text-[#F7EBDD] sm:text-[28px]">
                  {card.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 font-manrope text-[11.5px] leading-[1.55] text-[#F7EBDD]/85 sm:text-[13px]">
                  {card.description}
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 font-manrope text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F7EBDD] sm:mt-4 sm:text-[11px]">
                  <span>SHOP NOW</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
