"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductWithColors } from "@/lib/types";

export function ProductImage({
  product,
  selectedColor,
}: {
  product: ProductWithColors;
  selectedColor: string | null;
}) {
  const activeColor =
    product.colors.find((c: { name: string }) => c.name === selectedColor) || product.colors[0];
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative aspect-square rounded-2xl overflow-hidden bg-surface">
      {activeColor && (
        <Image
          key={activeColor.id}
          src={activeColor.imageUrl}
          alt={`${product.name} in ${activeColor.name}`}
          fill
          priority
          className={`object-cover transition-all duration-500 ${
            isLoading ? "scale-105 blur-sm" : "scale-100 blur-0"
          }`}
          sizes="(max-width: 768px) 100vw, 50vw"
          onLoad={() => setIsLoading(false)}
        />
      )}
    </div>
  );
}
