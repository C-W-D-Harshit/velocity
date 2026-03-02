"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "./cart-provider";

export function CartButton() {
  const { totalItems, toggleCart } = useCart();

  return (
    <button
      onClick={toggleCart}
      className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-hover transition-colors"
      aria-label={`Shopping cart with ${totalItems} items`}
    >
      <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
      {totalItems > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-5 h-5 text-[10px] font-bold bg-accent text-white rounded-full animate-[scale-in_0.2s_ease-out]">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </button>
  );
}
