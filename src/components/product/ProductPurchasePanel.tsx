"use client";

import Link from "next/link";
import {
  Check,
  Headphones,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { useState } from "react";
import type { Product } from "@/data/products";

type ProductPurchasePanelProps = {
  product: Product;
  onAddToBag: (quantity: number) => void;
  onBuyNow: (quantity: number) => void;
  toastMessage?: string;
};

export function ProductPurchasePanel({
  product,
  onAddToBag,
  onBuyNow,
  toastMessage,
}: ProductPurchasePanelProps) {
  const variants = product.variants?.length ? product.variants : [product.size];
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex flex-col items-start">
      <nav
        aria-label="Breadcrumb"
        className="font-manrope text-[12px] text-[#351018]/65"
      >
        <Link href="/" className="hover:text-[#570819]">
          Home
        </Link>{" "}
        <span className="mx-1">/</span>{" "}
        <Link href="/#shop" className="hover:text-[#570819]">
          {product.category}
        </Link>{" "}
        <span className="mx-1">/</span>{" "}
        <span className="text-[#351018]">{product.name}</span>
      </nav>

      <span className="mt-3 inline-flex rounded-full bg-[#F2E7EA] px-3.5 py-1 font-manrope text-[10px] font-semibold uppercase tracking-[0.14em] text-[#570819]">
        {product.type}
      </span>

      <h1 className="mt-3 font-instrument text-[34px] font-normal leading-[1.1] tracking-[-0.015em] text-[#351018] sm:text-[44px]">
        {product.name}
      </h1>

      {product.reviews > 0 && (
        <a
          href="#reviews"
          className="mt-3 inline-flex items-center gap-2 font-manrope text-[12.5px] font-medium text-[#351018]/80 hover:text-[#570819]"
        >
          <span className="inline-flex items-center gap-0.5 text-[#570819]">
            <Star size={13} fill="#570819" strokeWidth={0} />
            <Star size={13} fill="#570819" strokeWidth={0} />
            <Star size={13} fill="#570819" strokeWidth={0} />
            <Star size={13} fill="#570819" strokeWidth={0} />
            <Star size={13} fill="#570819" strokeWidth={0} />
          </span>
          <span>
            {product.rating.toFixed(1)} ({product.reviews} reviews)
          </span>
        </a>
      )}

      <p className="mt-4 max-w-[480px] font-manrope text-[14.5px] leading-[1.7] text-[#351018]/85 sm:text-[15px]">
        {product.description}
      </p>

      {/* Size / Variant Selector */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="font-manrope text-[12px] font-medium uppercase tracking-[0.1em] text-[#351018]/70">
          {product.kind === "healthcare" ? "Edition" : "Size"}
        </span>
        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => {
            const active = variant === selectedVariant;
            return (
              <button
                key={variant}
                type="button"
                onClick={() => setSelectedVariant(variant)}
                className={`rounded-full border px-4 py-1.5 font-manrope text-[12.5px] font-semibold transition-colors ${
                  active
                    ? "border-[#570819] bg-[#F2E7EA] text-[#570819]"
                    : "border-[#E8DCE0] bg-[#FFFCF7] text-[#351018]/75 hover:border-[#570819]/40"
                }`}
              >
                {variant}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="mt-5 flex items-baseline gap-3">
        <span className="font-manrope text-[28px] font-bold tracking-tight text-[#570819]">
          ₹{product.price.toLocaleString("en-IN")}
        </span>
        {product.oldPrice && (
          <span className="font-manrope text-[15px] text-[#351018]/45 line-through">
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </span>
        )}
      </div>

      {/* Quantity + Actions */}
      <div className="mt-5 flex w-full max-w-[460px] flex-col gap-3">
        <div className="inline-flex w-fit items-center rounded-full border border-[#570819]/25 bg-[#FFFCF7] px-2 py-1">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="p-2 text-[#570819] transition-colors hover:text-[#351018]"
          >
            <Minus size={14} />
          </button>
          <span className="w-8 text-center font-manrope text-[13px] font-semibold text-[#351018]">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="p-2 text-[#570819] transition-colors hover:text-[#351018]"
          >
            <Plus size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onAddToBag(quantity)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#570819] px-6 py-3.5 font-manrope text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#FFFCF7] shadow-[0_8px_22px_rgba(87,8,25,0.18)] transition-colors hover:bg-[#351018]"
          >
            <ShoppingBag size={15} />
            <span>Add to Bag</span>
          </button>

          <button
            type="button"
            onClick={() => onBuyNow(quantity)}
            className="inline-flex items-center justify-center rounded-full border border-[#570819]/40 bg-[#FFFCF7] px-6 py-3.5 font-manrope text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#570819] transition-colors hover:border-[#570819] hover:bg-[#F2E7EA]"
          >
            Buy Now
          </button>
        </div>
      </div>

      {toastMessage && (
        <div
          role="status"
          className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-[#570819]/10 px-4 py-1.5 font-manrope text-[12px] font-medium text-[#570819]"
        >
          <Check size={14} />
          {toastMessage}
        </div>
      )}

      {/* Trust / Delivery Info */}
      <div className="mt-6 grid w-full max-w-[460px] grid-cols-3 gap-3 border-t border-[#E8DCE0] pt-5">
        <div className="flex items-center gap-2 text-[#351018]/80">
          <ShieldCheck size={17} className="shrink-0 text-[#570819]" />
          <span className="font-manrope text-[11px] font-medium leading-tight">
            Secure Checkout
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#351018]/80">
          <Truck size={17} className="shrink-0 text-[#570819]" />
          <span className="font-manrope text-[11px] font-medium leading-tight">
            Easy Shopping
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#351018]/80">
          <Headphones size={17} className="shrink-0 text-[#570819]" />
          <span className="font-manrope text-[11px] font-medium leading-tight">
            Product Support
          </span>
        </div>
      </div>
    </div>
  );
}
