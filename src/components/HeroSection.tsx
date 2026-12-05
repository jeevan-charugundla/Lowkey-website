"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  Heart,
  Minus,
  Play,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { products, type Product } from "@/data/products";

type HeroSectionProps = {
  onExploreClick: () => void;
  onStoryClick: () => void;
  onAddToBag: (product: Product, quantity?: number) => void;
  wishlistIds: number[];
  onToggleWishlist: (product: Product) => void;
};

type HotspotBox = {
  productId: number;
  /** Exact bounding box percentages relative to original 1024x576 hero-lowkey.jpg */
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
};

const HERO_IMG_WIDTH = 1024;
const HERO_IMG_HEIGHT = 576;

const HERO_HOTSPOTS: HotspotBox[] = [
  {
    // LOWKEY Gentle Face Wash (x: 388..482, y: 306..543)
    productId: 3,
    leftPct: 37.89,
    topPct: 53.13,
    widthPct: 9.18,
    heightPct: 41.15,
  },
  {
    // LOWKEY Vitamin C Face Serum (x: 484..550, y: 326..515)
    productId: 1,
    leftPct: 47.27,
    topPct: 56.6,
    widthPct: 6.45,
    heightPct: 32.81,
  },
  {
    // LOWKEY Hydrating Face Moisturizer (x: 552..662, y: 414..532)
    productId: 2,
    leftPct: 53.91,
    topPct: 71.88,
    widthPct: 10.74,
    heightPct: 20.49,
  },
  {
    // LOWKEY SPF 50 Sunscreen (x: 664..746, y: 336..534)
    productId: 6,
    leftPct: 64.84,
    topPct: 58.33,
    widthPct: 8.01,
    heightPct: 34.38,
  },
  {
    // LOWKEY Digital Infrared Thermometer (x: 748..866, y: 353..535)
    productId: 9,
    leftPct: 73.05,
    topPct: 61.28,
    widthPct: 11.52,
    heightPct: 31.6,
  },
];

type RenderedRect = {
  containerWidth: number;
  containerHeight: number;
  left: number;
  top: number;
  width: number;
  height: number;
};

export function HeroSection({
  onExploreClick,
  onStoryClick,
  onAddToBag,
  wishlistIds,
  onToggleWishlist,
}: HeroSectionProps) {
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [rect, setRect] = useState<RenderedRect | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);

  const productMap = useMemo(() => {
    const map = new Map<number, Product>();
    for (const p of products) map.set(p.id, p);
    return map;
  }, []);

  const updateRenderedRect = useCallback(() => {
    const el = imageWrapRef.current;
    if (!el) return;
    const { width: containerWidth, height: containerHeight } =
      el.getBoundingClientRect();
    if (!containerWidth || !containerHeight) return;

    // Match responsive Tailwind object-position:
    // base: object-[68%_bottom], sm: object-[64%_bottom], lg: object-[76%_bottom]
    const vw = window.innerWidth;
    const posX = vw >= 1024 ? 0.76 : vw >= 640 ? 0.64 : 0.68;
    const posY = 1.0;

    const scale = Math.max(
      containerWidth / HERO_IMG_WIDTH,
      containerHeight / HERO_IMG_HEIGHT,
    );
    const width = HERO_IMG_WIDTH * scale;
    const height = HERO_IMG_HEIGHT * scale;
    const left = (containerWidth - width) * posX;
    const top = (containerHeight - height) * posY;

    setRect({ containerWidth, containerHeight, left, top, width, height });
  }, []);

  useEffect(() => {
    updateRenderedRect();
    const el = imageWrapRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => updateRenderedRect());
    observer.observe(el);
    window.addEventListener("resize", updateRenderedRect);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateRenderedRect);
    };
  }, [updateRenderedRect]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setQuickViewProduct(null);
        setHoveredId(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredId(null);
    }, 150);
  };

  const openQuickView = (product: Product) => {
    setHoveredId(null);
    setQuickViewQty(1);
    setQuickViewProduct(product);
  };

  const activeHotspot =
    hoveredId !== null
      ? HERO_HOTSPOTS.find((h) => h.productId === hoveredId) ?? null
      : null;
  const activeProduct =
    activeHotspot !== null
      ? productMap.get(activeHotspot.productId) ?? null
      : null;

  // Compute floating card position inside the right-side hero visual container
  // so it sits cleanly above the hovered product and never covers the left headline.
  const floatingCardStyle = useMemo(() => {
    if (!activeHotspot || !rect) return null;
    const cardWidth = Math.min(296, Math.max(240, rect.containerWidth - 24));
    const productCenterX =
      rect.left +
      ((activeHotspot.leftPct + activeHotspot.widthPct / 2) / 100) * rect.width;
    const productTopY = rect.top + (activeHotspot.topPct / 100) * rect.height;

    const clampedLeft = Math.max(
      12,
      Math.min(
        rect.containerWidth - cardWidth - 12,
        productCenterX - cardWidth / 2,
      ),
    );
    const bottomFromContainer = Math.max(
      16,
      rect.containerHeight - productTopY + 14,
    );

    return {
      width: cardWidth,
      left: clampedLeft,
      bottom: Math.min(bottomFromContainer, Math.max(16, rect.containerHeight - 196)),
    };
  }, [activeHotspot, rect]);

  return (
    <section
      id="home"
      aria-label="LOWKEY featured collection"
      className="relative w-full overflow-hidden bg-[#F8F3F5]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col lg:min-h-[600px] lg:flex-row lg:items-stretch xl:min-h-[640px]">
        {/* Left column: editorial copy & actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex w-full flex-col items-start justify-center px-6 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-12 lg:w-[44%] lg:py-20 lg:pl-14 lg:pr-6 xl:w-[42%] xl:pl-20"
        >
          <span className="inline-flex items-center rounded-full border border-[#570819]/15 bg-[#F2E7EA] px-4 py-1.5 font-manrope text-[11px] font-medium tracking-[0.04em] text-[#570819] sm:text-[12px]">
            Beauty &nbsp;•&nbsp; Healthcare &nbsp;•&nbsp; Wellness
          </span>

          <h1 className="mt-6 font-manrope text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#351018] sm:text-[48px] lg:text-[52px] xl:text-[60px]">
            A little care.
            <br />
            A lot of{" "}
            <span className="relative inline-block font-instrument text-[1.08em] font-normal italic tracking-[-0.01em] text-[#570819]">
              confidence.
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#C69A83]"
              />
            </span>
          </h1>

          <p className="mt-6 max-w-[430px] font-manrope text-[15px] font-normal leading-[1.7] text-[#351018]/85 sm:text-[16px]">
            Thoughtfully chosen essentials for your everyday beauty, healthcare
            and wellness rituals.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <motion.button
              type="button"
              onClick={onExploreClick}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-3 rounded-full bg-[#570819] px-7 py-3.5 font-manrope text-[14px] font-semibold text-[#F8F3F5] shadow-[0_8px_22px_rgba(87,8,25,0.18)] transition-colors duration-200 hover:bg-[#351018]"
            >
              <span>Explore the Collection</span>
              <ArrowRight size={17} strokeWidth={2} />
            </motion.button>

            <button
              type="button"
              onClick={onStoryClick}
              className="group inline-flex items-center gap-3 bg-transparent py-2 font-manrope text-[14px] font-semibold text-[#570819] transition-colors duration-200 hover:text-[#351018]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#570819]/40 text-[#570819] transition-colors duration-200 group-hover:border-[#570819] group-hover:bg-[#570819]/5">
                <Play size={14} className="ml-0.5 fill-current" />
              </span>
              <span>Our Story</span>
            </button>
          </div>
        </motion.div>

        {/* Right column: studio hero visual with interactive product hotspots */}
        <motion.div
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full lg:w-[56%] xl:w-[58%]"
        >
          <div
            ref={imageWrapRef}
            className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[600px] xl:min-h-[640px]"
          >
            <Image
              src="/images/hero-lowkey.jpg"
              alt="Smiling model with LOWKEY Gentle Face Wash, Vitamin C Face Serum, Hydrating Face Moisturizer, SPF 50 Sunscreen and Digital Infrared Thermometer against a burgundy arch"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-[68%_bottom] sm:object-[64%_bottom] lg:object-[76%_bottom]"
            />

            {/* Soft seamless blend into the pale blush background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#F8F3F5] to-transparent lg:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#F8F3F5] via-[#F8F3F5]/45 to-transparent lg:block"
            />

            {/* Crop-compensated hotspot layer matching exact rendered hero image box */}
            <div
              className="absolute"
              style={
                rect
                  ? {
                      left: rect.left,
                      top: rect.top,
                      width: rect.width,
                      height: rect.height,
                    }
                  : { inset: 0 }
              }
            >
              {HERO_HOTSPOTS.map((spot) => {
                const product = productMap.get(spot.productId);
                if (!product) return null;
                const isHovered = hoveredId === spot.productId;
                return (
                  <button
                    key={spot.productId}
                    type="button"
                    aria-label={`${product.name} — ${product.size} — ₹${product.price.toLocaleString("en-IN")}. Inspect or quick view.`}
                    onMouseEnter={() => {
                      if (
                        typeof window !== "undefined" &&
                        window.matchMedia("(hover: hover)").matches
                      ) {
                        clearCloseTimer();
                        setHoveredId(spot.productId);
                      }
                    }}
                    onMouseLeave={() => {
                      if (
                        typeof window !== "undefined" &&
                        window.matchMedia("(hover: hover)").matches
                      ) {
                        scheduleClose();
                      }
                    }}
                    onFocus={() => {
                      clearCloseTimer();
                      setHoveredId(spot.productId);
                    }}
                    onBlur={scheduleClose}
                    onClick={() => openQuickView(product)}
                    style={{
                      left: `${spot.leftPct}%`,
                      top: `${spot.topPct}%`,
                      width: `${spot.widthPct}%`,
                      height: `${spot.heightPct}%`,
                    }}
                    className={`absolute cursor-pointer rounded-xl border-0 bg-transparent transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#570819]/60 ${
                      isHovered
                        ? "bg-[#F8F3F5]/10 ring-1 ring-[#F8F3F5]/70 shadow-[0_0_24px_rgba(87,8,25,0.14)]"
                        : ""
                    }`}
                  />
                );
              })}
            </div>

            {/* Desktop floating product information card */}
            <AnimatePresence>
              {activeProduct && floatingCardStyle && (
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  onMouseEnter={clearCloseTimer}
                  onMouseLeave={scheduleClose}
                  style={{
                    width: floatingCardStyle.width,
                    left: floatingCardStyle.left,
                    bottom: floatingCardStyle.bottom,
                  }}
                  className="group/card pointer-events-auto absolute z-20 hidden rounded-2xl border border-[#570819]/15 bg-[#F8F3F5]/90 p-3.5 shadow-[0_18px_42px_rgba(53,16,24,0.16)] backdrop-blur-md md:block"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E8DCE0] bg-[#F2E7EA] p-1">
                      <img
                        src={activeProduct.image}
                        alt={activeProduct.name}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover/card:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-manrope text-[13.5px] font-semibold leading-snug text-[#570819]">
                          {activeProduct.name}
                        </h3>
                        <button
                          type="button"
                          aria-label={
                            wishlistIds.includes(activeProduct.id)
                              ? "Remove from wishlist"
                              : "Add to wishlist"
                          }
                          onClick={() => onToggleWishlist(activeProduct)}
                          className="shrink-0 rounded-full p-1 text-[#570819] transition-colors hover:bg-[#570819]/10"
                        >
                          <Heart
                            size={14}
                            fill={
                              wishlistIds.includes(activeProduct.id)
                                ? "#570819"
                                : "none"
                            }
                          />
                        </button>
                      </div>
                      <p className="mt-1 line-clamp-2 font-manrope text-[11px] leading-relaxed text-[#351018]/75">
                        {activeProduct.description}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 font-manrope text-[12px] font-medium text-[#351018]">
                        <span>{activeProduct.size}</span>
                        <span className="text-[#C69A83]">|</span>
                        <span className="font-semibold text-[#570819]">
                          ₹{activeProduct.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onAddToBag(activeProduct, 1)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#570819] px-3 py-2 font-manrope text-[11.5px] font-semibold text-[#F8F3F5] transition-colors hover:bg-[#351018]"
                    >
                      <ShoppingBag size={13} />
                      <span>Add to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openQuickView(activeProduct)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#570819]/30 bg-white/50 px-3 py-2 font-manrope text-[11.5px] font-semibold text-[#570819] transition-colors hover:border-[#570819] hover:bg-[#570819]/5"
                    >
                      <Eye size={13} />
                      <span>Quick View</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${quickViewProduct.name} quick view`}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setQuickViewProduct(null);
              }
            }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#351018]/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[660px] overflow-hidden rounded-3xl border border-[#E8DCE0] bg-[#F8F3F5] shadow-[0_24px_60px_rgba(53,16,24,0.28)]"
            >
              <button
                type="button"
                aria-label="Close quick view"
                onClick={() => setQuickViewProduct(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DCE0] bg-[#F8F3F5]/90 text-[#570819] transition-colors hover:bg-[#F2E7EA]"
              >
                <X size={17} />
              </button>

              <div className="grid sm:grid-cols-2">
                <div
                  className="relative flex aspect-[4/3] w-full items-center justify-center p-5 sm:aspect-auto sm:min-h-[360px]"
                  style={{ background: quickViewProduct.tone }}
                >
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="max-h-[300px] w-full object-contain"
                  />
                  {quickViewProduct.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#F8F3F5]/95 px-3 py-1 font-manrope text-[10px] font-semibold tracking-[0.12em] text-[#570819]">
                      {quickViewProduct.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <span className="inline-flex rounded-full border border-[#570819]/15 bg-[#F2E7EA] px-3 py-1 font-manrope text-[11px] font-medium text-[#570819]">
                      {quickViewProduct.size}
                    </span>

                    <h2 className="mt-3 font-manrope text-xl font-semibold leading-snug text-[#351018] sm:text-2xl">
                      {quickViewProduct.name}
                    </h2>

                    <div className="mt-2.5 flex items-baseline gap-2.5">
                      <span className="font-manrope text-xl font-bold text-[#570819]">
                        ₹{quickViewProduct.price.toLocaleString("en-IN")}
                      </span>
                      {quickViewProduct.oldPrice && (
                        <span className="font-manrope text-xs text-[#81736e] line-through">
                          ₹{quickViewProduct.oldPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    <p className="mt-3.5 font-manrope text-[13.5px] leading-relaxed text-[#351018]/80">
                      {quickViewProduct.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-[#570819]/25 bg-white/70 px-1.5 py-1">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            setQuickViewQty((q) => Math.max(1, q - 1))
                          }
                          className="p-1.5 text-[#570819]"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-7 text-center font-manrope text-xs font-semibold text-[#351018]">
                          {quickViewQty}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => setQuickViewQty((q) => q + 1)}
                          className="p-1.5 text-[#570819]"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onAddToBag(quickViewProduct, quickViewQty);
                          setQuickViewProduct(null);
                        }}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#570819] px-5 py-3 font-manrope text-[13px] font-semibold text-[#F8F3F5] shadow-sm transition-colors hover:bg-[#351018]"
                      >
                        <ShoppingBag size={15} />
                        <span>Add to Bag</span>
                      </button>
                    </div>

                    <Link
                      href={`/products/${quickViewProduct.id}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#570819]/25 bg-transparent px-4 py-2.5 font-manrope text-[12.5px] font-semibold text-[#570819] transition-colors hover:border-[#570819] hover:bg-[#570819]/5"
                    >
                      <span>View Full Details</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
