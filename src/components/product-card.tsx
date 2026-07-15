import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Product } from "@/content/products";
import { getCategoryName } from "@/content/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}/`}
      className="product-card group"
      aria-label={`${product.name} — ${product.tagline}`}
    >
      <div className="product-card-image">
        <span className="product-mark">{product.name}</span>
      </div>
      <div className="product-card-body">
        <span className="product-pill">{getCategoryName(product.category)}</span>
        <h3 className="font-heading text-base font-semibold">{product.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {product.tagline}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-brand-deep">
          View details
          <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
