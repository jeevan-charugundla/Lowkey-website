"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { EditorialHeading } from "@/components/EditorialHeading";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { products, type Product } from "@/data/products";
import {
  mergeCartItem,
  notifyStoreSync,
  readStoredCart,
  STORE_SYNC_EVENT,
  WISHLIST_STORAGE_KEY,
  writeStoredCart,
} from "@/lib/cart";

export type SortOption = "featured" | "price-asc" | "price-desc" | "name";

type CategoryTile = {
  title: string;
  image: string;
  href: string;
};

const SHOP_CATEGORY_TILES: CategoryTile[] = [
  {
    title: "Skincare",
    image: "/images/products/face-wash.jpg",
    href: "/collections/skincare",
  },
  {
    title: "Face Care",
    image: "/images/products/vitamin-c-serum.jpg",
    href: "/collections/skincare",
  },
  {
    title: "Wellness",
    image: "/images/products/moisturizer.jpg",
    href: "/shop",
  },
  {
    title: "Healthcare",
    image: "/images/products/thermometer.jpg",
    href: "/collections/healthcare",
  },
];

type CollectionPageViewProps = {
  breadcrumbLabel: string;
  eyebrow: string;
  headingPrefix: string;
  headingItalic: string;
  description: string;
  baseProducts: Product[];
  filterOptions: string[];
  showCategoryTiles?: boolean;
  initialSearch?: string;
  initialFilter?: string;
};

function getProductSubCategory(product: Product): string {
  const lower = product.name.toLowerCase();
  if (lower.includes("face wash")) return "Face Wash";
  if (lower.includes("serum")) return "Face Serum";
  if (lower.includes("moisturizer")) return "Moisturiser";
  if (lower.includes("sunscreen")) return "Sun Protection";
  if (product.kind === "healthcare") return "Healthcare";
  return product.category;
}

export function CollectionPageView({
  breadcrumbLabel,
  eyebrow,
  headingPrefix,
  headingItalic,
  description,
  baseProducts,
  filterOptions,
  showCategoryTiles = false,
  initialSearch = "",
  initialFilter = "All",
}: CollectionPageViewProps) {
  const [search, setSearch] = useState(initialSearch);
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  useEffect(() => {
    const syncWishlist = () => {
      try {
        const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as number[];
          if (Array.isArray(parsed)) setWishlist(parsed);
        }
      } catch {
        // Ignore storage errors
      }
    };
    syncWishlist();
    window.addEventListener(STORE_SYNC_EVENT, syncWishlist);
    return () => window.removeEventListener(STORE_SYNC_EVENT, syncWishlist);
  }, []);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2300);
  };

  const handleAddToBag = (product: Product) => {
    const current = readStoredCart();
    const next = mergeCartItem(current, product, 1);
    writeStoredCart(next);
    notify("Added to your bag");
  };

  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.includes(product.id);
    const next = exists
      ? wishlist.filter((id) => id !== product.id)
      : [...wishlist, product.id];
    setWishlist(next);
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      notifyStoreSync();
    } catch {
      // Ignore storage errors
    }
    notify(exists ? "Removed from your wishlist" : "Saved to your wishlist");
  };

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = baseProducts.filter((product) => {
      const sub = getProductSubCategory(product);
      const matchesFilter =
        activeFilter === "All" ||
        (activeFilter === "Skincare" && product.kind === "skincare") ||
        (activeFilter === "Healthcare" && product.kind === "healthcare") ||
        sub === activeFilter ||
        product.category === activeFilter;

      const matchesSearch =
        !q ||
        `${product.name} ${product.category} ${product.type} ${product.size}`
          .toLowerCase()
          .includes(q);

      return matchesFilter && matchesSearch;
    });

    const copy = [...filtered];
    if (sortBy === "price-asc") {
      copy.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      copy.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      copy.sort((a, b) => a.name.localeCompare(b.name));
    }
    return copy;
  }, [baseProducts, activeFilter, search, sortBy]);

  return (
    <main className="min-h-screen bg-[#F8F3F5] text-[#351018]">
      <SiteHeader />

      <section className="mx-auto max-w-[1360px] px-4 pb-16 pt-6 sm:px-8 sm:pt-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="font-manrope text-[11px] font-medium uppercase tracking-[0.14em] text-[#351018]/60"
        >
          <Link href="/" className="hover:text-[#570819]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-[#570819]">
            {breadcrumbLabel}
          </span>
        </nav>

        {/* Collection Heading */}
        <header className="mt-4 max-w-[680px]">
          <div className="flex items-center gap-3">
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#570819]">
              {eyebrow}
            </span>
            <span className="h-px w-10 bg-[#C69A83]" aria-hidden="true" />
          </div>
          <EditorialHeading
            as="h1"
            align="left"
            tone="burgundy"
            primary={headingPrefix}
            accent={headingItalic}
            underlineAccent
            className="mt-2.5"
          />
          <p className="mt-3 font-manrope text-[14.5px] leading-[1.7] text-[#351018]/80 sm:text-[15.5px]">
            {description}
          </p>
        </header>

        {/* Optional Category Tiles (Shop All) */}
        {showCategoryTiles && (
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
            {SHOP_CATEGORY_TILES.map((tile) => (
              <Link
                key={tile.title}
                href={tile.href}
                className="group relative flex h-[110px] items-end overflow-hidden rounded-2xl border border-[#E8DCE0] bg-[#F2E7EA] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#570819]/30 hover:shadow-[0_12px_28px_rgba(87,8,25,0.08)] sm:h-[132px] sm:p-5"
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="pointer-events-none absolute right-3 top-1/2 h-[86%] w-24 -translate-y-1/2 object-contain opacity-90 transition-transform duration-300 group-hover:scale-105 sm:w-28"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F2E7EA] via-[#F2E7EA]/75 to-transparent"
                />
                <div className="relative z-10 flex w-full items-center justify-between gap-2">
                  <span className="font-instrument text-[24px] leading-none text-[#351018] sm:text-[28px]">
                    {tile.title}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#570819]/30 text-[#570819] transition-colors group-hover:bg-[#570819] group-hover:text-[#FFFCF7]">
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Search, Filter & Sort Toolbar */}
        <div className="mt-8 flex flex-col gap-3.5 rounded-2xl border border-[#E8DCE0] bg-[#FFFCF7] p-3.5 shadow-[0_6px_20px_rgba(53,16,24,0.04)] lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="flex items-center gap-2.5 rounded-full border border-[#E8DCE0] bg-[#F8F3F5] px-4 py-2 lg:w-[250px] xl:w-[270px]">
            <Search size={16} className="shrink-0 text-[#570819]" />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="w-full border-0 bg-transparent font-manrope text-[13px] text-[#351018] outline-none placeholder:text-[#351018]/50"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="text-[#570819]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          {filterOptions.length > 1 && (
            <div className="flex flex-1 flex-wrap items-center gap-2">
              {filterOptions.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    className={`rounded-full border px-3.5 py-1.5 font-manrope text-[12px] font-medium transition-colors ${
                      isActive
                        ? "border-[#570819] bg-[#570819] text-[#FFFCF7]"
                        : "border-[#E8DCE0] bg-[#FFFCF7] text-[#351018]/80 hover:border-[#570819]/40 hover:text-[#570819]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}

          {/* Product Count + Sort Dropdown */}
          <div className="flex items-center justify-between gap-4 border-t border-[#E8DCE0] pt-3 lg:border-t-0 lg:pt-0">
            <span className="font-manrope text-[12px] font-medium text-[#351018]/70">
              {filteredAndSorted.length}{" "}
              {filteredAndSorted.length === 1 ? "product" : "products"}
            </span>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as SortOption)}
                aria-label="Sort products"
                className="appearance-none rounded-full border border-[#E8DCE0] bg-[#F8F3F5] py-1.5 pl-4 pr-9 font-manrope text-[12.5px] font-medium text-[#351018] outline-none focus:border-[#570819]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#570819]"
              />
            </div>
          </div>
        </div>

        {/* Product Grid: 2 cols mobile, 3 cols tablet, 5 cols desktop */}
        {filteredAndSorted.length > 0 ? (
          <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 xl:grid-cols-5">
            {filteredAndSorted.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              const subLabel = getProductSubCategory(product);
              const isCutout = product.image.startsWith("/images/products/");

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-[22px] border border-[#E8DCE0] bg-[#FFFCF7] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(87,8,25,0.08)]"
                >
                  <div>
                    <div
                      style={{ background: product.tone }}
                      className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl"
                    >
                      <Link
                        href={`/products/${product.id}`}
                        className="flex h-full w-full items-center justify-center p-4"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                            isCutout ? "object-contain" : "object-cover rounded-xl"
                          }`}
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleToggleWishlist(product)}
                        aria-label={
                          isWishlisted
                            ? `Remove ${product.name} from wishlist`
                            : `Save ${product.name} to wishlist`
                        }
                        className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#E8DCE0] bg-[#FFFCF7]/90 text-[#570819] transition-colors hover:bg-[#F2E7EA]"
                      >
                        <Heart
                          size={15}
                          fill={isWishlisted ? "#570819" : "none"}
                        />
                      </button>
                    </div>

                    <div className="mt-3 px-1">
                      <span className="font-manrope text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C69A83]">
                        {subLabel}
                      </span>
                      <Link href={`/products/${product.id}`}>
                        <h2 className="mt-1 line-clamp-2 font-manrope text-[14.5px] font-semibold leading-snug tracking-[-0.01em] text-[#351018] transition-colors group-hover:text-[#570819] sm:text-[15.5px]">
                          {product.name}
                        </h2>
                      </Link>
                      <span className="mt-0.5 block font-manrope text-[12px] text-[#351018]/65">
                        {product.size}
                      </span>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="font-manrope text-[15px] font-bold text-[#351018]">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        {product.oldPrice && (
                          <span className="font-manrope text-[11px] text-[#351018]/45 line-through">
                            ₹{product.oldPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToBag(product)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#570819] px-4 py-2.5 font-manrope text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFFCF7] transition-colors hover:bg-[#351018]"
                  >
                    <ShoppingBag size={13} />
                    <span>Add to Bag</span>
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-[#E8DCE0] bg-[#FFFCF7] px-6 py-16 text-center">
            <p className="font-manrope text-sm text-[#351018]/75">
              No products matched your current filter or search.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setSearch("");
              }}
              className="mt-4 rounded-full bg-[#570819] px-6 py-2.5 font-manrope text-xs font-semibold text-[#FFFCF7]"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">LOWKEY ✦</div>
            <p>
              Beauty, healthcare and everyday wellness essentials. A little
              care, at your own pace.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/shop">Shop all</Link>
            <Link href="/collections/skincare">Skincare</Link>
            <Link href="/collections/healthcare">Healthcare</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/about">About Us</Link>
            <Link href="/">Home</Link>
          </div>
          <div>
            <h4>Say hello</h4>
            <a href="mailto:hello@lowkey.example">hello@lowkey.example</a>
            <p>We&apos;d love to hear from you.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LOWKEY. All rights reserved.</span>
          <span>Made for your everyday moments.</span>
        </div>
      </footer>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </main>
  );
}
