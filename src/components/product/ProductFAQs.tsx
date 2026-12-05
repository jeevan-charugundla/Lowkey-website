"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import type { ProductFaq } from "@/data/products";

type ProductFAQsProps = {
  faqs: ProductFaq[];
};

export function ProductFAQs({ faqs }: ProductFAQsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section id="faqs" className="scroll-mt-24 py-12 sm:py-14">
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="font-manrope text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#570819]">
            FAQ
          </span>
          <h2 className="mt-2 font-instrument text-[30px] font-normal leading-[1.14] text-[#351018] sm:text-[36px]">
            Have questions?
            <br />
            <span className="italic text-[#570819]">We&apos;ve got you covered.</span>
          </h2>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#E8DCE0] bg-[#FFFCF7] transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-manrope text-[14px] font-semibold text-[#351018] transition-colors hover:text-[#570819]"
                >
                  <span>{faq.question}</span>
                  <span className="shrink-0 text-[#570819]">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-[#E8DCE0]/70 px-5 py-3.5 font-manrope text-[13.5px] leading-[1.7] text-[#351018]/80">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
