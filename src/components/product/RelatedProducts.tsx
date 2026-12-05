"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";

type RelatedProductsProps = {
  items: Product[];
};

export function RelatedProducts({ items }: RelatedProductsProps) {
  if (items.length === 0) return null;

  return (
    <section className="py-12 sm:py-14">
      <div className="rounded-[26px] border border-[#E8DCE0] bg-[#F2E7EA]/80 p-6 sm:p-9">
        <div className="grid items-center gap-7 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-manrope text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#570819]">
              COMPLETE YOUR ROUTINE
            </span>
            <h2 className="mt-2 font-instrument text-[30px] font-normal leading-[1.14] text-[#351018] sm:text-[34px]">
              Pair it with{" "}
              <span className="italic text-[#570819]">everyday essentials.</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-9">
            {items.map((item) => {
              const isLocalCutout = item.image.startsWith("/images/products/");
              return (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#E8DCE0] bg-[#FFFCF7] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#570819]/30 hover:shadow-[0_10px_24px_rgba(87,8,25,0.08)]"
                >
                  <div
                    style={{ background: item.tone }}
                    className="flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        isLocalCutout ? "object-contain" : "object-cover rounded-lg"
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-manrope text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C69A83]">
                      {item.category}
                    </span>
                    <h3 className="mt-0.5 line-clamp-2 font-manrope text-[13.5px] font-semibold leading-snug text-[#351018]">
                      {item.name}
                    </h3>
                    <span className="mt-1 block font-manrope text-[12.5px] font-bold text-[#570819]">
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#570819]/25 text-[#570819] transition-colors group-hover:bg-[#570819] group-hover:text-[#FFFCF7]"
                  >
                    <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
