"use client";

import Link from "next/link";
import type { Product } from "@/data/products";

type VideoProductLabelProps = {
  product: Product;
  isActive: boolean;
};

export function VideoProductLabel({
  product,
  isActive,
}: VideoProductLabelProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className={`mt-3.5 flex w-full items-center gap-3 rounded-xl bg-[#F8F0EA] px-3 py-2.5 text-[#351820] shadow-[0_6px_18px_rgba(20,6,10,0.18)] transition-all duration-300 hover:bg-white ${
        isActive ? "opacity-100" : "opacity-90"
      }`}
    >
      <div className="flex h-11 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F2E7EA] p-1">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="h-6 w-px shrink-0 bg-[#351820]/15" aria-hidden="true" />
      <span className="line-clamp-2 font-manrope text-[12.5px] font-semibold leading-snug text-[#351820] sm:text-[13px]">
        {product.name}
      </span>
    </Link>
  );
}
