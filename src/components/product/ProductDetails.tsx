"use client";

import type { Product, ProductSpec } from "@/data/products";

type ProductDetailsProps = {
  product: Product;
  specs: ProductSpec[];
};

export function ProductDetails({ product, specs }: ProductDetailsProps) {
  const isHealthcare = product.kind === "healthcare";

  return (
    <section id="details" className="scroll-mt-24 py-4">
      <div className="rounded-[24px] border border-[#E8DCE0] bg-[#FFFCF7] p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-manrope text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#570819]">
              {isHealthcare ? "SPECIFICATIONS" : "PRODUCT DETAILS"}
            </span>
            <h2 className="mt-1.5 font-instrument text-[28px] font-normal text-[#351018] sm:text-[32px]">
              {isHealthcare
                ? "Verified technical information."
                : "Everything you need to know."}
            </h2>
          </div>
          <span className="font-manrope text-[12px] text-[#351018]/65">
            {product.name} · {product.size}
          </span>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-[#E8DCE0] pt-6 sm:grid-cols-2">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-[#E8DCE0]/80 bg-[#F8F3F5]/65 px-4 py-3.5"
            >
              <dt className="font-manrope text-[11px] font-semibold uppercase tracking-[0.14em] text-[#570819]">
                {spec.label}
              </dt>
              <dd className="mt-1 font-manrope text-[13.5px] leading-relaxed text-[#351018]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
