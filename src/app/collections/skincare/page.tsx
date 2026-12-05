"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { CollectionPageView } from "@/components/collection/CollectionPageView";
import { products } from "@/data/products";

const SKINCARE_IDS = new Set([3, 1, 2, 6]);

const CATEGORY_PARAM_MAP: Record<string, string> = {
  "face-wash": "Face Wash",
  "face-serum": "Face Serum",
  moisturizer: "Moisturiser",
  moisturiser: "Moisturiser",
  "sun-protection": "Sun Protection",
};

function SkincareCollectionContent() {
  const searchParams = useSearchParams();
  const categoryParam = (searchParams.get("category") ?? "").toLowerCase();
  const initialFilter = CATEGORY_PARAM_MAP[categoryParam] ?? "All";

  const skincareProducts = useMemo(
    () =>
      products.filter(
        (product) => product.kind === "skincare" && SKINCARE_IDS.has(product.id),
      ),
    [],
  );

  return (
    <CollectionPageView
      breadcrumbLabel="Skincare"
      eyebrow="SKINCARE COLLECTION"
      headingPrefix="Your everyday"
      headingItalic="skincare essentials."
      description="Thoughtful cleansers, serums, moisturizers, and daily sun care crafted for calm, consistent routines."
      baseProducts={skincareProducts}
      filterOptions={[
        "All",
        "Face Wash",
        "Face Serum",
        "Moisturiser",
        "Sun Protection",
      ]}
      initialFilter={initialFilter}
    />
  );
}

export default function SkincareCollectionPage() {
  return (
    <Suspense fallback={null}>
      <SkincareCollectionContent />
    </Suspense>
  );
}
