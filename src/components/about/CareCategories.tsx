"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CareCategories() {
  return (
    <section
      aria-label="Two sides of everyday care"
      className="w-full bg-[#F8F3F5] pb-16 pt-4 sm:pb-20"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="font-instrument text-[34px] font-normal leading-[1.12] text-[#351018] sm:text-[42px]">
            Two sides of everyday{" "}
            <span className="italic text-[#570819]">care.</span>
          </h2>
          <div className="mt-4 h-px w-12 bg-[#C69A83]" aria-hidden="true" />
          <p className="mt-4 font-manrope text-[14px] leading-[1.7] text-[#351018]/80 sm:text-[15px]">
            From self-care rituals to everyday wellness, LOWKEY brings together
            beauty and healthcare essentials under one thoughtful brand.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {/* Card 1: Skincare */}
          <Link
            href="/collections/skincare"
            className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#E8DCE0] bg-[#F2E7EA] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(87,8,25,0.09)] sm:p-5"
          >
            <div>
              <div className="grid h-[190px] grid-cols-3 gap-2 overflow-hidden rounded-2xl bg-[#EADCD7] p-3">
                <img
                  src="/images/products/face-wash.jpg"
                  alt="LOWKEY Gentle Face Wash"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <img
                  src="/images/products/vitamin-c-serum.jpg"
                  alt="LOWKEY Vitamin C Face Serum"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <img
                  src="/images/products/moisturizer.jpg"
                  alt="LOWKEY Hydrating Face Moisturizer"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-instrument text-[28px] font-normal text-[#570819]">
                Skincare
              </h3>
              <p className="mt-1.5 font-manrope text-[13.5px] leading-[1.6] text-[#351018]/80">
                Simple everyday skincare essentials for your routine.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 font-manrope text-[11px] font-semibold uppercase tracking-[0.14em] text-[#570819]">
              <span>Explore Skincare</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </div>
          </Link>

          {/* Card 2: Healthcare */}
          <Link
            href="/collections/healthcare"
            className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#E8DCE0] bg-[#F2E7EA] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(87,8,25,0.09)] sm:p-5"
          >
            <div>
              <div className="flex h-[190px] items-center justify-center overflow-hidden rounded-2xl bg-[#EADCD7] p-4">
                <img
                  src="/images/products/thermometer.jpg"
                  alt="LOWKEY Digital Infrared Thermometer"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-instrument text-[28px] font-normal text-[#570819]">
                Healthcare
              </h3>
              <p className="mt-1.5 font-manrope text-[13.5px] leading-[1.6] text-[#351018]/80">
                Practical healthcare essentials for everyday needs at home.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 font-manrope text-[11px] font-semibold uppercase tracking-[0.14em] text-[#570819]">
              <span>Explore Healthcare</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
