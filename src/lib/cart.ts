import { products, type Product } from "@/data/products";

export type CartLine = {
  product: Product;
  quantity: number;
};

export const CART_STORAGE_KEY = "lowkey_cart";
export const WISHLIST_STORAGE_KEY = "lowkey_wishlist";
export const STORE_SYNC_EVENT = "lowkey-store-sync";

export function notifyStoreSync(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(STORE_SYNC_EVENT));
}

export function readStoredCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: number; quantity: number }>;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => {
        const product = products.find((p) => p.id === item.id);
        if (!product || !Number.isFinite(item.quantity) || item.quantity <= 0) {
          return null;
        }
        return { product, quantity: Math.floor(item.quantity) };
      })
      .filter((line): line is CartLine => line !== null);
  } catch {
    return [];
  }
}

export function writeStoredCart(cart: CartLine[]): void {
  if (typeof window === "undefined") return;
  try {
    const payload = cart.map((line) => ({
      id: line.product.id,
      quantity: line.quantity,
    }));
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
    notifyStoreSync();
  } catch {
    // Ignore storage quota errors
  }
}

export function mergeCartItem(
  current: CartLine[],
  product: Product,
  quantity = 1,
): CartLine[] {
  const qty = Math.max(1, Math.floor(quantity));
  const existing = current.find((line) => line.product.id === product.id);
  if (existing) {
    return current.map((line) =>
      line.product.id === product.id
        ? { ...line, quantity: line.quantity + qty }
        : line,
    );
  }
  return [...current, { product, quantity: qty }];
}
