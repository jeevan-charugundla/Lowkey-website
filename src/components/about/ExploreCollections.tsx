"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const COLLECTIONS = [
  {
    title: "Skincare essentials.",
    description: "Build a routine that feels like you.",
    href: "/collections/skincare",
    image: "/images/products/vitamin-c-serum.jpg",
    alt: "LOWKEY Vitamin C Face Serum",
  },
  {
    title: "Healthcare essentials.",
    description: "Everyday wellness, made simpler.",
    href: "/collections/healthcare",
    image: "/images/products/thermometer.jpg",
    alt: "LOWKEY Digital Infrared Thermometer",
  },
] as const;

export function ExploreCollections() {
  return (
    <section
      aria-label="Explore our essentials"
      className="w-full bg-[#F8F3F5] py-16 text-[#351018] sm:py-20"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <header className="text-center">
          <span className="font-manrope text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#570819]">
            EXPLORE OUR ESSENTIALS
          </span>
          <h2 className="mt-2.5 font-instrument text-[34px] font-normal text-[#351018] sm:text-[44px]">
            Find care for <span className="italic text-[#570819]">your everyday.</span>
          </h2>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {COLLECTIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-5 rounded-[22px] border border-[#E8DCE0] bg-[#F2E7EA] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#570819]/30 hover:shadow-[0_14px_30px_rgba(87,8,25,0.08)] sm:p-5"
            >
              <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#EADCD7] p-3 sm:h-32 sm:w-32">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-instrument text-[26px] font-normal leading-tight text-[#570819] sm:text-[30px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-manrope text-[13px] text-[#351018]/80 sm:text-[14px]">
                  {item.description}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#570819]/30 text-[#570819] transition-colors group-hover:bg-[#570819] group-hover:text-[#F7EBDD]"
              >
                <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
