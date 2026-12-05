import { products, type Product } from "@/data/products";

export type StoryCategory = "All Stories" | "Skincare" | "Healthcare";

export type CustomerStoryEntry = {
  id: string;
  productId: number;
  category: "Skincare" | "Healthcare";
  displayName: string;
  roleLabel: string;
  quote: string;
  image: string;
  isDemo: boolean;
};

export type ResolvedCustomerStory = CustomerStoryEntry & {
  product: Product;
};

export const customerStories: CustomerStoryEntry[] = [
  {
    id: "story-serum",
    productId: 1,
    category: "Skincare",
    displayName: "Demo Story · Morning Routine",
    roleLabel: "Illustrative Preview",
    quote:
      "Placeholder for a verified customer story highlighting how LOWKEY Vitamin C Face Serum fits into a simple daily morning routine.",
    image: "/images/lowkey-after-concept.jpg",
    isDemo: true,
  },
  {
    id: "story-wash",
    productId: 3,
    category: "Skincare",
    displayName: "Demo Story · Gentle Cleanse",
    roleLabel: "Illustrative Preview",
    quote:
      "Placeholder for a verified customer story sharing everyday cleansing comfort with LOWKEY Gentle Face Wash.",
    image: "/images/products/face-wash.jpg",
    isDemo: true,
  },
  {
    id: "story-moisturizer",
    productId: 2,
    category: "Skincare",
    displayName: "Demo Story · Daily Hydration",
    roleLabel: "Illustrative Preview",
    quote:
      "Placeholder for a verified customer story on keeping skin feeling soft with LOWKEY Hydrating Face Moisturizer.",
    image: "/images/products/moisturizer.jpg",
    isDemo: true,
  },
  {
    id: "story-sunscreen",
    productId: 6,
    category: "Skincare",
    displayName: "Demo Story · Everyday SPF",
    roleLabel: "Illustrative Preview",
    quote:
      "Placeholder for a verified customer story about wearing LOWKEY SPF 50 Sunscreen comfortably every day.",
    image: "/images/products/sunscreen.jpg",
    isDemo: true,
  },
  {
    id: "story-thermometer",
    productId: 9,
    category: "Healthcare",
    displayName: "Demo Story · Home Care",
    roleLabel: "Illustrative Preview",
    quote:
      "Placeholder for a verified customer story on quick, hygienic temperature checks with the LOWKEY Digital Infrared Thermometer.",
    image: "/images/products/thermometer.jpg",
    isDemo: true,
  },
];

export function resolveCustomerStories(
  entries: CustomerStoryEntry[] = customerStories,
): ResolvedCustomerStory[] {
  const map = new Map<number, Product>(products.map((p) => [p.id, p]));
  return entries
    .map((entry) => {
      const product = map.get(entry.productId);
      if (!product) return null;
      return { ...entry, product };
    })
    .filter((item): item is ResolvedCustomerStory => item !== null);
}
