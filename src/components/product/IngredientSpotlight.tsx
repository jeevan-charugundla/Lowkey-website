"use client";

import { Sparkles } from "lucide-react";
import type { ProductSpotlightItem } from "@/data/products";

type IngredientSpotlightProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ProductSpotlightItem[];
  productImage: string;
  productName: string;
  tone: string;
};

export function IngredientSpotlight({
  eyebrow,
  title,
  subtitle,
  items,
  productImage,
  productName,
  tone,
}: IngredientSpotlightProps) {
  const isLocalCutout = productImage.startsWith("/images/products/");

  return (
    <section id="spotlight" className="scroll-mt-24 py-4">
      <div className="grid items-center gap-8 rounded-[26px] border border-[#E8DCE0] bg-[#F2E7EA]/75 p-6 sm:p-9 lg:grid-cols-12">
        {/* Left: Editorial Heading */}
        <div className="lg:col-span-4">
          <span className="font-manrope text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#570819]">
            {eyebrow}
          </span>
          <h2 className="mt-2.5 font-instrument text-[30px] font-normal leading-[1.12] text-[#351018] sm:text-[36px]">
            {title}
          </h2>
          <p className="mt-3 font-manrope text-[13.5px] leading-[1.7] text-[#351018]/80">
            {subtitle}
          </p>
        </div>

        {/* Center: Product-Specific Highlights */}
        <div className="space-y-4 border-y border-[#351018]/10 py-5 lg:col-span-5 lg:border-x lg:border-y-0 lg:px-7 lg:py-0">
          {items.map((item) => (
            <div key={item.name} className="flex items-start gap-3.5">
              <div
                style={{ background: item.tone }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#570819]/15 text-[#570819]"
              >
                <Sparkles size={17} strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-manrope text-[14.5px] font-semibold text-[#351018]">
                  {item.name}
                </h3>
                <p className="mt-1 font-manrope text-[13px] leading-[1.6] text-[#351018]/75">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Product Visual */}
        <div className="flex items-center justify-center lg:col-span-3">
          <div
            style={{ background: tone }}
            className="flex h-44 w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-[#E8DCE0] p-4"
          >
            <img
              src={productImage}
              alt={productName}
              className={`h-full w-full ${
                isLocalCutout ? "object-contain" : "object-cover rounded-xl"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
