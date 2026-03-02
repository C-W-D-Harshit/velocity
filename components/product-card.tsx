"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProductWithColors } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: ProductWithColors }) {
  const [prefetch, setPrefetch] = useState(false);
  const primaryImage = product.colors[0]?.imageUrl;

  return (
    <Link
      href={`/products/${product.slug}`}
      prefetch={prefetch ? undefined : false}
      onMouseEnter={() => setPrefetch(true)}
      className="group block"
    >
      <div className="relative aspect-square rounded-xl overflow-hidden bg-surface mb-3">
        {primaryImage && (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Category badge */}
        <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider font-semibold bg-background/80 backdrop-blur-sm px-2.5 py-1 rounded-full">
          {product.category}
        </span>
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-semibold leading-tight group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-muted truncate">{product.tagline}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="text-sm font-medium">
            {formatPrice(product.price)}
          </span>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 4).map((color: { id: string; name: string; value: string }) => (
              <span
                key={color.id}
                className="w-3 h-3 rounded-full border border-border/50"
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-muted ml-0.5">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
