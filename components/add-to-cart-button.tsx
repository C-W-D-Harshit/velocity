"use client";

import { useState, useTransition } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "./cart-provider";
import { addToCart } from "@/lib/actions/cart";
import type { ProductWithColors, CartItemWithProduct } from "@/lib/types";
import { useRouter } from "next/navigation";

export function AddToCartButton({
  product,
  selectedColor,
  selectedSize,
}: {
  product: ProductWithColors;
  selectedColor: string | null;
  selectedSize: number | null;
}) {
  const { optimisticAddItem, openCart } = useCart();
  const [isPending, startTransition] = useTransition();
  const [justAdded, setJustAdded] = useState(false);
  const router = useRouter();

  const color = selectedColor || product.colors[0]?.name;
  const size = selectedSize;

  const disabled = !size;

  const handleClick = () => {
    if (disabled || !color || !size) return;

    const optimisticItem: CartItemWithProduct = {
      id: `optimistic-${Date.now()}`,
      cartId: "",
      productId: product.id,
      color,
      size,
      quantity: 1,
      product: product,
    };

    optimisticAddItem(optimisticItem);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
    openCart();

    startTransition(async () => {
      try {
        await addToCart({
          productId: product.id,
          color,
          size,
        });
      } finally {
        router.refresh();
      }
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isPending}
      className={`w-full h-14 flex items-center justify-center gap-2.5 text-sm font-semibold rounded-lg transition-all active:scale-[0.98] ${
        disabled
          ? "bg-surface text-muted cursor-not-allowed"
          : justAdded
          ? "bg-green-600 text-white"
          : "bg-accent hover:bg-accent-hover text-white"
      }`}
    >
      {justAdded ? (
        <>
          <Check className="w-4 h-4" strokeWidth={2} />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingBag className="w-4 h-4" strokeWidth={2} />
          {disabled ? "Select a Size" : "Add to Cart"}
        </>
      )}
    </button>
  );
}
