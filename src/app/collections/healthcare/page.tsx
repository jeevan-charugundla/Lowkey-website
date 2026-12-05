"use client";

import { useMemo } from "react";
import { CollectionPageView } from "@/components/collection/CollectionPageView";
import { products } from "@/data/products";

export default function HealthcareCollectionPage() {
  const healthcareProducts = useMemo(
    () =>
      products.filter(
        (product) => product.kind === "healthcare" && product.id === 9,
      ),
    [],
  );

  return (
    <CollectionPageView
      breadcrumbLabel="Healthcare"
      eyebrow="HEALTHCARE COLLECTION"
      headingPrefix="Everyday healthcare,"
      headingItalic="made simpler."
      description="Dependable, hygienic home healthcare essentials designed for calm everyday family care."
      baseProducts={healthcareProducts}
      filterOptions={["All"]}
    />
  );
}
