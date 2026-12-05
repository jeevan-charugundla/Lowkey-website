"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { CollectionPageView } from "@/components/collection/CollectionPageView";
import { products } from "@/data/products";

const CORE_PRODUCT_IDS = new Set([3, 1, 2, 6, 9]);

function ShopAllContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const shopProducts = useMemo(
    () => products.filter((product) => CORE_PRODUCT_IDS.has(product.id)),
    [],
  );

  return (
    <CollectionPageView
      breadcrumbLabel="Shop All"
      eyebrow="THE COLLECTION"
      headingPrefix="Explore the"
      headingItalic="essentials."
      description="Every LOWKEY essential in one place. Find your favourites and build a routine that feels like you."
      baseProducts={shopProducts}
      filterOptions={[
        "All",
        "Skincare",
        "Healthcare",
        "Face Wash",
        "Face Serum",
        "Moisturiser",
        "Sun Protection",
      ]}
      showCategoryTiles
      initialSearch={initialQuery}
    />
  );
}

export default function ShopAllPage() {
  return (
    <Suspense fallback={null}>
      <ShopAllContent />
    </Suspense>
  );
}
