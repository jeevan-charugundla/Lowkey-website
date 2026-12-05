"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Minus, Plus, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { IngredientSpotlight } from "@/components/product/IngredientSpotlight";
import { ProductBenefitCards } from "@/components/product/ProductBenefitCards";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductFAQs } from "@/components/product/ProductFAQs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductHowToUse } from "@/components/product/ProductHowToUse";
import { ProductInformationTabs } from "@/components/product/ProductInformationTabs";
import { ProductPurchasePanel } from "@/components/product/ProductPurchasePanel";
import { ProductReviews } from "@/components/product/ProductReviews";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { findProductByParam, products } from "@/data/products";
import {
  mergeCartItem,
  notifyStoreSync,
  readStoredCart,
  STORE_SYNC_EVENT,
  WISHLIST_STORAGE_KEY,
  writeStoredCart,
  type CartLine,
} from "@/lib/cart";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = findProductByParam(params?.id ?? "");

  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const sync = () => {
      setCart(readStoredCart());
      try {
        const rawWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (rawWishlist) {
          const parsed = JSON.parse(rawWishlist) as number[];
          if (Array.isArray(parsed)) setWishlist(parsed);
        }
      } catch {
        // Ignore storage errors
      }
    };
    sync();
    window.addEventListener(STORE_SYNC_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORE_SYNC_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products.filter((item) => item.id !== product.id).slice(0, 3);
  }, [product]);

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0,
  );

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2300);
  }

  function handleAddToBag(quantity: number) {
    if (!product) return;
    const next = mergeCartItem(cart, product, quantity);
    setCart(next);
    writeStoredCart(next);
    notify("Added to your bag");
  }

  function handleBuyNow(quantity: number) {
    if (!product) return;
    const next = mergeCartItem(cart, product, quantity);
    setCart(next);
    writeStoredCart(next);
    setCartOpen(true);
  }

  function toggleWishlist() {
    if (!product) return;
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
  }

  function updateQuantity(id: number, delta: number) {
    const next = cart
      .map((line) =>
        line.product.id === id
          ? { ...line, quantity: line.quantity + delta }
          : line,
      )
      .filter((line) => line.quantity > 0);
    setCart(next);
    writeStoredCart(next);
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F8F3F5] px-6 py-24 text-[#351018]">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#E8DCE0] bg-[#FFFCF7] p-10 text-center">
          <h1 className="font-instrument text-4xl text-[#570819]">
            Product not found
          </h1>
          <p className="mt-3 font-manrope text-sm text-[#351018]/75">
            We couldn&apos;t find that LOWKEY essential.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#570819] px-6 py-3 font-manrope text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFCF7]"
          >
            <ArrowLeft size={15} />
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  return (
    <main className="min-h-screen bg-[#F8F3F5] text-[#351018]">
      <SiteHeader />

      {/* Section 1: Product Hero / Purchase Area */}
      <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <ProductGallery
              images={product.gallery ?? [product.image]}
              productName={product.name}
              tone={product.tone}
              tag={product.tag}
              isWishlisted={isWishlisted}
              onToggleWishlist={toggleWishlist}
            />
          </div>

          <div className="lg:col-span-6">
            <ProductPurchasePanel
              product={product}
              onAddToBag={handleAddToBag}
              onBuyNow={handleBuyNow}
              toastMessage={toast}
            />
          </div>
        </div>
      </section>

      {/* Section 2: Product Information Tabs */}
      <ProductInformationTabs kind={product.kind} />

      {/* Sections 3–8: Unified Burgundy & Ivory Product Experience */}
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <ProductBenefitCards
          headline={product.benefitHeadline}
          italicAccent={product.benefitItalic}
          benefits={product.benefits}
        />

        <IngredientSpotlight
          eyebrow={product.spotlightEyebrow}
          title={product.spotlightTitle}
          subtitle={product.spotlightSubtitle}
          items={product.spotlightItems}
          productImage={product.image}
          productName={product.name}
          tone={product.tone}
        />

        <ProductHowToUse title={product.howToUseTitle} steps={product.steps} />

        <ProductDetails product={product} specs={product.specs} />

        <RelatedProducts items={relatedProducts} />

        <ProductReviews
          rating={product.rating}
          reviewsCount={product.reviews}
          productName={product.name}
        />

        <ProductFAQs faqs={product.faqs} />
      </div>

      {/* Footer */}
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
            <h4>Help</h4>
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

      {/* Cart Drawer */}
      {cartOpen && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCartOpen(false);
          }}
        >
          <aside className="drawer" aria-label="Shopping bag">
            <div className="drawer-head">
              <h2>Your bag ({cartCount})</h2>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close drawer"
              >
                <X />
              </button>
            </div>
            {cart.length ? (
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
                      ₹{(line.product.price * line.quantity).toLocaleString("en-IN")}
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
                  Continue to checkout
                </button>
              </>
            ) : (
              <div className="empty-state">
                Your bag is waiting for a little something.
              </div>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
