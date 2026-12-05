"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Heart, Minus, Plus, Search, ShoppingBag, Sparkles, X, Star, Trash2 } from "lucide-react";
import { products, type Product } from "@/data/products";
import { SiteHeader } from "@/components/SiteHeader";
import { BrandMarquee } from "@/components/BrandMarquee";
import { CollectionShowcase } from "@/components/CollectionShowcase";
import { HeroSection } from "@/components/HeroSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { LowkeyEditSection } from "@/components/edit/LowkeyEditSection";
import { CustomerStoriesPage } from "@/components/reviews/CustomerStoriesPage";
import {
  mergeCartItem,
  notifyStoreSync,
  readStoredCart,
  STORE_SYNC_EVENT,
  WISHLIST_STORAGE_KEY,
  writeStoredCart,
  type CartLine,
} from "@/lib/cart";

export default function HomePage() {
  const router = useRouter();
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  useEffect(() => {
    const syncStorage = () => {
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
    syncStorage();
    window.addEventListener(STORE_SYNC_EVENT, syncStorage);
    window.addEventListener("storage", syncStorage);
    return () => {
      window.removeEventListener(STORE_SYNC_EVENT, syncStorage);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);
  const [drawer, setDrawer] = useState<"cart" | "wishlist" | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState("");

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const cartTotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const wishlistProducts = products.filter((product) => wishlist.includes(product.id));

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2300);
  }

  function addToCart(product: Product, quantity = 1) {
    const next = mergeCartItem(cart, product, quantity);
    setCart(next);
    writeStoredCart(next);
    notify("Added to your bag");
  }

  function updateQuantity(id: number, delta: number) {
    const next = cart
      .map((line) =>
        line.product.id === id ? { ...line, quantity: line.quantity + delta } : line,
      )
      .filter((line) => line.quantity > 0);
    setCart(next);
    writeStoredCart(next);
  }

  function toggleWishlist(product: Product) {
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

  function scrollToProducts(_category = "All") {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main>
      <SiteHeader />

      <HeroSection
        onExploreClick={() => scrollToProducts()}
        onStoryClick={() => router.push("/about")}
        onAddToBag={addToCart}
        wishlistIds={wishlist}
        onToggleWishlist={toggleWishlist}
      />

      <BrandMarquee />

      <CollectionShowcase />

      <LowkeyEditSection />

      <CustomerStoriesPage />

      <NewsletterSection />

      <footer className="footer">
        <div className="footer-inner">
          <div><div className="footer-brand">LOWKEY ✦</div><p>Beauty, healthcare and everyday wellness essentials. A little care, at your own pace.</p><div style={{ display: "flex", gap: 14, marginTop: 20, color: "#e2cfc3", fontSize: 11 }}>INSTAGRAM &nbsp; · &nbsp; PINTEREST</div></div>
          <div><h4>Explore</h4><a href="#shop">Shop all</a><a href="#categories">Skincare</a><a href="#categories">Bodycare</a><a href="#categories">Wellness</a></div>
          <div><h4>Help</h4><a href="#footer">Contact us</a><a href="#footer">FAQs</a><a href="#footer">Shipping & returns</a><a href="#footer">Privacy policy</a></div>
          <div><h4>Say hello</h4><a href="mailto:hello@lowkey.example">hello@lowkey.example</a><p>We'd love to hear from you.</p></div>
        </div>
        <div className="footer-bottom"><span>© 2026 LOWKEY. All rights reserved.</span><span>Made for your everyday moments.</span></div>
      </footer>

      <nav className="mobile-nav" aria-label="Mobile quick navigation"><a href="#home"><Sparkles /><span>HOME</span></a><a href="#shop"><Search /><span>SHOP</span></a><button onClick={() => setDrawer("wishlist")}><Heart /><span>SAVED</span></button><button onClick={() => setDrawer("cart")}><ShoppingBag /><span>BAG ({cartCount})</span></button></nav>

      {drawer && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setDrawer(null); }}><aside className="drawer" aria-label={drawer === "cart" ? "Shopping bag" : "Wishlist"}>
        <div className="drawer-head"><h2>{drawer === "cart" ? `Your bag (${cartCount})` : `Your wishlist (${wishlist.length})`}</h2><button className="drawer-close" onClick={() => setDrawer(null)} aria-label="Close drawer"><X /></button></div>
        {drawer === "cart" ? cart.length ? <>{cart.map((line) => <div className="cart-row" key={line.product.id}><img src={line.product.image} alt={line.product.name} /><div><h4>{line.product.name}</h4><p>{line.product.type}</p><div className="qty-control"><button onClick={() => updateQuantity(line.product.id, -1)} aria-label="Decrease quantity"><Minus size={12} /></button><span style={{ fontSize: 12 }}>{line.quantity}</span><button onClick={() => updateQuantity(line.product.id, 1)} aria-label="Increase quantity"><Plus size={12} /></button></div></div><strong style={{ fontSize: 12, color: "#570819" }}>₹{(line.product.price * line.quantity).toLocaleString("en-IN")}</strong></div>)}<div className="drawer-total"><span>Subtotal</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div><p style={{ fontSize: 10, color: "#89776f", lineHeight: 1.7 }}>Shipping and taxes calculated at checkout. Checkout is a frontend demo in this version.</p><button className="button-primary" style={{ width: "100%" }} onClick={() => notify("Checkout will be connected in the next phase")}>Continue to checkout <ArrowRight size={14} /></button><button className="button-outline" style={{ width: "100%", marginTop: 10 }} onClick={() => setDrawer(null)}>Continue shopping</button></> : <div className="empty-state"><ShoppingBag size={30} color="#a88c7e" style={{ margin: "0 auto 15px" }} />Your bag is waiting for a little something.<br /><button className="button-primary" style={{ marginTop: 20 }} onClick={() => { setDrawer(null); scrollToProducts(); }}>Explore products</button></div> : wishlistProducts.length ? wishlistProducts.map((product) => <div className="cart-row" key={product.id}><img src={product.image} alt={product.name} /><div><h4>{product.name}</h4><p>{product.type}</p><strong style={{ display: "block", color: "#570819", marginTop: 10, fontSize: 12 }}>₹{product.price.toLocaleString("en-IN")}</strong><button onClick={() => addToCart(product)} style={{ border: 0, background: "transparent", color: "#570819", padding: "10px 0 0", fontSize: 10, textDecoration: "underline" }}>Add to bag</button></div><button className="drawer-close" aria-label="Remove from wishlist" onClick={() => toggleWishlist(product)}><Trash2 size={16} /></button></div>) : <div className="empty-state"><Heart size={30} color="#a88c7e" style={{ margin: "0 auto 15px" }} />Keep the things you love close.<br /><button className="button-primary" style={{ marginTop: 20 }} onClick={() => { setDrawer(null); scrollToProducts(); }}>Discover favourites</button></div>}
      </aside></div>}

      {selectedProduct && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}><aside className="drawer" style={{ width: "min(560px,100%)" }}><div className="drawer-head"><h2>Product details</h2><button className="drawer-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details"><X /></button></div><img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: "100%", height: 300, objectFit: selectedProduct.image.startsWith("/images/products/") ? "contain" : "cover", padding: selectedProduct.image.startsWith("/images/products/") ? 16 : 0, background: selectedProduct.tone }} /><div style={{ marginTop: 22 }}><span className="product-meta">{selectedProduct.category} · {selectedProduct.type}</span><h2 className="serif" style={{ color: "#570819", fontWeight: 400, fontSize: 32, margin: "10px 0" }}>{selectedProduct.name}</h2><div className="rating"><Star size={12} fill="#a7834d" strokeWidth={0} /> {selectedProduct.rating} ({selectedProduct.reviews} reviews)</div><p style={{ color: "#78665e", fontSize: 13, lineHeight: 1.9, margin: "18px 0" }}>{selectedProduct.description}</p><strong style={{ color: "#570819", fontSize: 19 }}>₹{selectedProduct.price.toLocaleString("en-IN")}</strong><button className="button-primary" style={{ width: "100%", marginTop: 22 }} onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>Add to bag <ShoppingBag size={15} /></button><p style={{ fontSize: 10, color: "#99867c", lineHeight: 1.7, marginTop: 15 }}>Product details shown are demonstration content. Confirm ingredients, usage directions, claims and suitability against verified product information before launch.</p></div></aside></div>}
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
