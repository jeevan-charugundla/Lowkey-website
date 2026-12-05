"use client";

import { ArrowRight } from "lucide-react";
import type { ProductStep } from "@/data/products";

type ProductHowToUseProps = {
  title: string;
  steps: ProductStep[];
};

export function ProductHowToUse({ title, steps }: ProductHowToUseProps) {
  return (
    <section id="how-to-use" className="scroll-mt-24 py-12 sm:py-14">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <span className="font-manrope text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#570819]">
            HOW TO USE
          </span>
          <h2 className="mt-2 font-instrument text-[30px] font-normal leading-[1.14] text-[#351018] sm:text-[34px]">
            {title}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-9">
          {steps.map((step, index) => (
            <div key={step.step} className="relative flex items-stretch gap-3">
              <article className="flex flex-1 flex-col justify-between rounded-[20px] border border-[#E8DCE0] bg-[#FFFCF7] p-5">
                <div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#570819] font-manrope text-[11px] font-semibold text-[#FFFCF7]">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-manrope text-[15px] font-semibold text-[#351018]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 font-manrope text-[13px] leading-[1.6] text-[#351018]/75">
                    {step.description}
                  </p>
                </div>
              </article>

              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center text-[#C69A83] sm:flex"
                >
                  <ArrowRight size={15} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
