"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { products, type Product } from "@/data/products";
import {
  mergeCartItem,
  notifyStoreSync,
  readStoredCart,
  STORE_SYNC_EVENT,
  WISHLIST_STORAGE_KEY,
  writeStoredCart,
  type CartLine,
} from "@/lib/cart";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop" },
  { label: "Skincare", href: "/collections/skincare" },
  { label: "Healthcare", href: "/collections/healthcare" },
  { label: "About Us", href: "/about" },
] as const;

const GLASS_STYLE = {
  backgroundColor: "rgba(255, 252, 247, 0.78)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(255, 255, 255, 0.65)",
} as const;

const PILL_TRANSITION = {
  transitionProperty: "transform, opacity",
  transitionDuration: "340ms",
  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

function readStoredWishlist(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as number[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [drawer, setDrawer] = useState<"cart" | "wishlist" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");

  const syncFromStorage = () => {
    setCart(readStoredCart());
    setWishlist(readStoredWishlist());
  };

  useEffect(() => {
    syncFromStorage();
    window.addEventListener(STORE_SYNC_EVENT, syncFromStorage);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener(STORE_SYNC_EVENT, syncFromStorage);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  useEffect(() => {
    const evaluateScroll = () => {
      rafIdRef.current = null;
      const y = window.scrollY;
      const current = scrolledRef.current;
      const next = current ? y >= 55 : y > 90;
      if (next !== current) {
        scrolledRef.current = next;
        setScrolled(next);
        if (next) {
          setSearchOpen(false);
          setMobileMenu(false);
        }
      }
    };

    const onScroll = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(evaluateScroll);
    };

    evaluateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2300);
  };

  const updateQuantity = (id: number, delta: number) => {
    const next = cart
      .map((line) =>
        line.product.id === id
          ? { ...line, quantity: line.quantity + delta }
          : line,
      )
      .filter((line) => line.quantity > 0);
    setCart(next);
    writeStoredCart(next);
  };

  const addToCart = (product: Product) => {
    const next = mergeCartItem(cart, product, 1);
    setCart(next);
    writeStoredCart(next);
    notify("Added to your bag");
  };

  const toggleWishlist = (product: Product) => {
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

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0,
  );
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div className="announcement">
        A LITTLE SOMETHING FOR YOURSELF &nbsp; ✦ &nbsp; DISCOVER YOUR EVERYDAY ESSENTIALS
      </div>

      <header className="pointer-events-none sticky top-0 z-40 h-[84px] w-full md:h-[96px]">
        {/* STATE A: Expanded Navbar (Top of Page) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            aria-hidden={scrolled}
            style={{
              ...GLASS_STYLE,
              ...PILL_TRANSITION,
              boxShadow: "0 10px 28px rgba(87, 8, 25, 0.08)",
            }}
            className={`flex h-[64px] w-[96%] max-w-[1600px] origin-center items-center justify-between rounded-[999px] px-5 will-change-transform md:h-[76px] md:px-9 ${
              scrolled
                ? "pointer-events-none -translate-y-0.5 scale-x-[0.58] scale-y-[0.76] opacity-0"
                : "pointer-events-auto translate-y-0 scale-x-100 scale-y-100 opacity-100"
            }`}
          >
            {/* Left: Original LOWKEY Logo */}
            <Link
              href="/"
              tabIndex={scrolled ? -1 : undefined}
              className="flex shrink-0 items-center overflow-hidden rounded-sm"
              aria-label="LOWKEY home"
            >
              <Image
                src="/images/lowkey-logo.jpg"
                alt="LOWKEY"
                width={420}
                height={140}
                priority
                className="h-auto w-[104px] object-contain md:w-[126px]"
              />
            </Link>

            {/* Center: 5 Navigation Links */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1.5 font-manrope text-[14px] md:flex lg:gap-2.5"
            >
              {NAV_LINKS.map((item) => {
                const isActive = isNavActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    tabIndex={scrolled ? -1 : undefined}
                    className={`shrink-0 whitespace-nowrap rounded-full px-[22px] py-[10px] transition-colors duration-200 ${
                      isActive
                        ? "bg-[#570819] font-semibold text-[#F7EBDD] shadow-[0_6px_16px_rgba(87,8,25,0.24)]"
                        : "font-medium text-[#351018] hover:bg-[#570819]/[0.06] hover:text-[#570819]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: 4 Icons on Desktop + Hamburger on Mobile */}
            <div className="flex shrink-0 items-center">
              <div className="hidden items-center gap-2 md:flex lg:gap-3">
                <button
                  type="button"
                  tabIndex={scrolled ? -1 : undefined}
                  className="relative inline-flex p-2 text-[#351018] transition-colors duration-200 hover:text-[#570819]"
                  aria-label="Search products"
                  onClick={() => setSearchOpen(!searchOpen)}
                >
                  <Search size={19} strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  tabIndex={scrolled ? -1 : undefined}
                  className="relative inline-flex p-2 text-[#351018] transition-colors duration-200 hover:text-[#570819]"
                  aria-label="Account"
                  onClick={() => notify("Account sign-in coming soon")}
                >
                  <UserRound size={19} strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  tabIndex={scrolled ? -1 : undefined}
                  className="relative inline-flex p-2 text-[#351018] transition-colors duration-200 hover:text-[#570819]"
                  aria-label="Wishlist"
                  onClick={() => setDrawer("wishlist")}
                >
                  <Heart size={19} strokeWidth={1.7} />
                  {wishlist.length > 0 && (
                    <span className="count-dot">{wishlist.length}</span>
                  )}
                </button>
                <button
                  type="button"
                  tabIndex={scrolled ? -1 : undefined}
                  className="relative inline-flex p-2 text-[#351018] transition-colors duration-200 hover:text-[#570819]"
                  aria-label="Shopping bag"
                  onClick={() => setDrawer("cart")}
                >
                  <ShoppingBag size={19} strokeWidth={1.7} />
                  {cartCount > 0 && (
                    <span className="count-dot">{cartCount}</span>
                  )}
                </button>
              </div>

              <button
                type="button"
                tabIndex={scrolled ? -1 : undefined}
                className="inline-flex p-2 text-[#351018] transition-colors duration-200 hover:text-[#570819] md:hidden"
                aria-label="Open menu"
                onClick={() => setMobileMenu(!mobileMenu)}
              >
                {mobileMenu ? (
                  <X size={20} strokeWidth={1.7} />
                ) : (
                  <Menu size={20} strokeWidth={1.7} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* STATE B: Compact Navbar (Scrolled State — ONLY the 5 links) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <nav
            aria-label="Compact navigation"
            aria-hidden={!scrolled}
            style={{
              ...GLASS_STYLE,
              ...PILL_TRANSITION,
              boxShadow: "0 12px 30px rgba(87, 8, 25, 0.12)",
            }}
            className={`flex h-[48px] w-fit max-w-[94vw] origin-center items-center gap-1 overflow-x-auto rounded-[999px] px-3 font-manrope text-[13px] will-change-transform md:h-[50px] md:gap-1.5 md:px-4 md:text-[14px] ${
              scrolled
                ? "pointer-events-auto translate-y-0 scale-x-100 scale-y-100 opacity-100"
                : "pointer-events-none translate-y-0.5 scale-x-[1.24] scale-y-[1.16] opacity-0"
            }`}
          >
            {NAV_LINKS.map((item) => {
              const isActive = isNavActive(item.href);
              return (
                <Link
                  key={`compact-${item.href}`}
                  href={item.href}
                  tabIndex={scrolled ? undefined : -1}
                  className={`shrink-0 whitespace-nowrap rounded-full px-[16px] py-[7px] transition-colors duration-200 ${
                    isActive
                      ? "bg-[#570819] font-semibold text-[#F7EBDD] shadow-[0_6px_16px_rgba(87,8,25,0.24)]"
                      : "font-medium text-[#351018] hover:bg-[#570819]/[0.06] hover:text-[#570819]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {searchOpen && !scrolled && (
          <form
            onSubmit={handleSearchSubmit}
            style={GLASS_STYLE}
            className="pointer-events-auto absolute left-1/2 top-[88px] w-[96%] max-w-[1600px] -translate-x-1/2 rounded-2xl px-6 py-3 shadow-[0_14px_36px_rgba(87,8,25,0.12)]"
          >
            <div className="flex items-center gap-2.5">
              <Search size={17} color="#570819" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search LOWKEY essentials..."
                className="flex-1 border-0 bg-transparent text-[13px] text-[#351018] outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#570819] px-4 py-1.5 font-manrope text-[11px] font-semibold text-[#F7EBDD]"
              >
                Search
              </button>
              <button
                type="button"
                className="p-1 text-[#570819]"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                aria-label="Close search"
              >
                <X size={17} />
              </button>
            </div>
          </form>
        )}

        {mobileMenu && !scrolled && (
          <div
            style={GLASS_STYLE}
            className="pointer-events-auto absolute left-1/2 top-[78px] grid w-[96%] -translate-x-1/2 gap-2.5 rounded-3xl px-6 py-5 font-manrope text-[14px] font-medium text-[#351018] shadow-[0_14px_36px_rgba(87,8,25,0.14)] md:hidden"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className={`w-fit rounded-full px-4 py-2 transition-colors duration-200 ${
                  isNavActive(item.href)
                    ? "bg-[#570819] font-semibold text-[#F7EBDD] shadow-[0_6px_16px_rgba(87,8,25,0.22)]"
                    : "text-[#351018] hover:bg-[#570819]/[0.06] hover:text-[#570819]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 flex items-center gap-4 border-t border-[#E8DCE0] pt-3">
              <button
                type="button"
                aria-label="Search"
                onClick={() => {
                  setMobileMenu(false);
                  setSearchOpen(true);
                }}
                className="p-1.5 text-[#570819]"
              >
                <Search size={19} />
              </button>
              <button
                type="button"
                aria-label="Account"
                onClick={() => {
                  setMobileMenu(false);
                  notify("Account sign-in coming soon");
                }}
                className="p-1.5 text-[#570819]"
              >
                <UserRound size={19} />
              </button>
              <button
                type="button"
                aria-label="Wishlist"
                onClick={() => {
                  setMobileMenu(false);
                  setDrawer("wishlist");
                }}
                className="relative p-1.5 text-[#570819]"
              >
                <Heart size={19} />
                {wishlist.length > 0 && (
                  <span className="count-dot">{wishlist.length}</span>
                )}
              </button>
              <button
                type="button"
                aria-label="Shopping bag"
                onClick={() => {
                  setMobileMenu(false);
                  setDrawer("cart");
                }}
                className="relative p-1.5 text-[#570819]"
              >
                <ShoppingBag size={19} />
                {cartCount > 0 && <span className="count-dot">{cartCount}</span>}
              </button>
            </div>
          </div>
        )}
      </header>

      {drawer && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDrawer(null);
          }}
        >
          <aside
            className="drawer"
            aria-label={drawer === "cart" ? "Shopping bag" : "Wishlist"}
          >
            <div className="drawer-head">
              <h2>
                {drawer === "cart"
                  ? `Your bag (${cartCount})`
                  : `Your wishlist (${wishlist.length})`}
              </h2>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setDrawer(null)}
                aria-label="Close drawer"
              >
                <X />
              </button>
            </div>

            {drawer === "cart" ? (
              cart.length ? (
                <>
                  {cart.map((line) => (
                    <div className="cart-row" key={line.product.id}>
                      <img src={line.product.image} alt={line.product.name} />
                      <div>
                        <h4>{line.product.name}</h4>
                        <p>{line.product.type}</p>
                        <div className="qty-control">
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.product.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{ fontSize: 12 }}>{line.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.product.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <strong style={{ fontSize: 12, color: "#570819" }}>
                        ₹
                        {(line.product.price * line.quantity).toLocaleString(
                          "en-IN",
                        )}
                      </strong>
                    </div>
                  ))}
                  <div className="drawer-total">
                    <span>Subtotal</span>
                    <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                  </div>
                  <button
                    type="button"
                    className="button-primary"
                    style={{ width: "100%" }}
                    onClick={() =>
                      notify("Checkout will be connected in the next phase")
                    }
                  >
                    Continue to checkout <ArrowRight size={14} />
                  </button>
                </>
              ) : (
                <div className="empty-state">
                  Your bag is waiting for a little something.
                  <br />
                  <Link
                    href="/shop"
                    onClick={() => setDrawer(null)}
                    className="button-primary mt-5 inline-flex"
                  >
                    Explore products
                  </Link>
                </div>
              )
            ) : wishlistProducts.length ? (
              wishlistProducts.map((product) => (
                <div className="cart-row" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div>
                    <h4>{product.name}</h4>
                    <p>{product.type}</p>
                    <strong
                      style={{
                        display: "block",
                        color: "#570819",
                        marginTop: 10,
                        fontSize: 12,
                      }}
                    >
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      style={{
                        border: 0,
                        background: "transparent",
                        color: "#570819",
                        padding: "10px 0 0",
                        fontSize: 10,
                        textDecoration: "underline",
                      }}
                    >
                      Add to bag
                    </button>
                  </div>
                  <button
                    type="button"
                    className="drawer-close"
                    aria-label="Remove from wishlist"
                    onClick={() => toggleWishlist(product)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-state">
                Keep the things you love close.
                <br />
                <Link
                  href="/shop"
                  onClick={() => setDrawer(null)}
                  className="button-primary mt-5 inline-flex"
                >
                  Discover favourites
                </Link>
              </div>
            )}
          </aside>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
