import { products, type Product } from "@/data/products";

export type EditVideoEntry = {
  id: string;
  productId: number;
  category: string;
  labelNumber: string;
  /** Populate with an .mp4 path or URL when video assets are ready */
  videoSrc?: string;
  posterSrc?: string;
};

export type ResolvedEditVideo = EditVideoEntry & {
  product: Product;
};

export const editVideos: EditVideoEntry[] = [
  {
    id: "edit-01",
    productId: 3,
    category: "Skincare",
    labelNumber: "01",
    videoSrc: "",
    posterSrc: "",
  },
  {
    id: "edit-02",
    productId: 1,
    category: "Skincare",
    labelNumber: "02",
    videoSrc: "",
    posterSrc: "",
  },
  {
    id: "edit-03",
    productId: 2,
    category: "Skincare",
    labelNumber: "03",
    videoSrc: "",
    posterSrc: "",
  },
  {
    id: "edit-04",
    productId: 6,
    category: "Skincare",
    labelNumber: "04",
    videoSrc: "",
    posterSrc: "",
  },
  {
    id: "edit-05",
    productId: 9,
    category: "Healthcare",
    labelNumber: "05",
    videoSrc: "",
    posterSrc: "",
  },
  {
    id: "edit-06",
    productId: 3,
    category: "Skincare",
    labelNumber: "06",
    videoSrc: "",
    posterSrc: "",
  },
  {
    id: "edit-07",
    productId: 1,
    category: "Skincare",
    labelNumber: "07",
    videoSrc: "",
    posterSrc: "",
  },
  {
    id: "edit-08",
    productId: 6,
    category: "Skincare",
    labelNumber: "08",
    videoSrc: "",
    posterSrc: "",
  },
];

export function resolveEditVideos(
  entries: EditVideoEntry[] = editVideos,
): ResolvedEditVideo[] {
  const productMap = new Map<number, Product>(
    products.map((product) => [product.id, product]),
  );

  return entries
    .map((entry) => {
      const product = productMap.get(entry.productId);
      if (!product) return null;
      return { ...entry, product };
    })
    .filter((item): item is ResolvedEditVideo => item !== null);
}
