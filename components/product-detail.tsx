"use client";

import { useState } from "react";
import { ProductImage } from "@/components/product-image";
import { SizeSelector } from "@/components/size-selector";
import { ColorSelector } from "@/components/color-selector";
import { AddToCartButton } from "@/components/add-to-cart-button";
import type { ProductWithColors } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function ProductDetail({ product }: { product: ProductWithColors }) {
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product.colors[0]?.name ?? null
  );
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
      {/* Image */}
      <ProductImage product={product} selectedColor={selectedColor} />

      {/* Details */}
      <div className="flex flex-col justify-center space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-1.5">
            {product.category}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            {product.name}
          </h1>
          <p className="text-lg text-muted mt-1 italic">{product.tagline}</p>
        </div>

        <p className="text-2xl font-bold">{formatPrice(product.price)}</p>

        <p className="text-sm text-muted leading-relaxed">
          {product.description}
        </p>

        <div className="space-y-5 pt-2">
          <ColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
          />

          <SizeSelector
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSelect={setSelectedSize}
          />
        </div>

        <div className="pt-2">
          <AddToCartButton
            product={product}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
          />
        </div>

        {/* Extra info */}
        <div className="flex items-center gap-6 pt-4 text-xs text-muted border-t border-border/50">
          <span>Free shipping over $150</span>
          <span className="w-px h-3 bg-border" />
          <span>30-day returns</span>
          <span className="w-px h-3 bg-border" />
          <span>2-year warranty</span>
        </div>
      </div>
    </div>
  );
}
