"use client";

import {
  Clock,
  Droplet,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  Thermometer,
} from "lucide-react";
import type { ProductBenefit } from "@/data/products";

type ProductBenefitCardsProps = {
  headline: string;
  italicAccent: string;
  benefits: ProductBenefit[];
};

function BenefitIcon({ name }: { name: ProductBenefit["icon"] }) {
  const props = { size: 22, strokeWidth: 1.6, className: "text-[#F7EBDD]" };
  switch (name) {
    case "droplet":
      return <Droplet {...props} />;
    case "leaf":
      return <Leaf {...props} />;
    case "sun":
      return <Sun {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    case "thermometer":
      return <Thermometer {...props} />;
    case "clock":
      return <Clock {...props} />;
    case "heart":
      return <Heart {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}

export function ProductBenefitCards({
  headline,
  italicAccent,
  benefits,
}: ProductBenefitCardsProps) {
  return (
    <section id="overview" className="scroll-mt-24 py-12 sm:py-14">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <h2 className="font-instrument text-[30px] font-normal leading-[1.14] text-[#351018] sm:text-[34px]">
            {headline}{" "}
            <span className="italic text-[#570819]">{italicAccent}</span>
          </h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 lg:col-span-9 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className={`relative flex min-w-[240px] flex-1 flex-col justify-between overflow-hidden rounded-[22px] p-6 text-[#F7EBDD] sm:min-w-[250px] lg:min-w-0 ${
                index === 1 ? "bg-[#48202B]" : "bg-[#570819]"
              }`}
            >
              {/* Subtle restrained tonal curve */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-[#F7EBDD]/[0.06]"
              />
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7EBDD]/20 bg-[#F7EBDD]/[0.06]">
                  <BenefitIcon name={benefit.icon} />
                </div>
                <h3 className="font-manrope text-[16px] font-semibold leading-snug text-[#F7EBDD]">
                  {benefit.title}
                </h3>
                <p className="mt-2 font-manrope text-[13px] leading-[1.6] text-[#F7EBDD]/80">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
