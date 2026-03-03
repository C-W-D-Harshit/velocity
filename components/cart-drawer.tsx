"use client";

import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useCart } from "./cart-provider";
import { removeFromCart, updateQuantity } from "@/lib/actions/cart";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export function CartDrawer() {
  const {
    items,
    totalItems,
    totalPrice,
    isOpen,
    closeCart,
    optimisticRemoveItem,
    optimisticUpdateQuantity,
  } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-background border-l border-border z-50 flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="text-lg font-semibold tracking-tight">
            Cart ({totalItems})
          </h2>
          <button
            onClick={closeCart}
            className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-hover transition-colors"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-muted">
              <ShoppingBag className="w-12 h-12" strokeWidth={1} />
              <p className="text-sm">Your cart is empty</p>
              <button
                onClick={closeCart}
                className="text-sm text-accent hover:text-accent-hover transition-colors"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => {
                const colorVariant = item.product.colors.find(
                  (c: { name: string; imageUrl: string }) => c.name === item.color
                );
                const isOptimisticItem = item.id.startsWith("optimistic-");
                return (
                  <li
                    key={item.id}
                    className="flex gap-4 animate-[fade-in_0.2s_ease-out]"
                  >
                    <Link
                      href={`/products/${item.product.slug}`}
                      onClick={closeCart}
                      className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-surface"
                    >
                      <Image
                        src={colorVariant?.imageUrl || item.product.colors[0]?.imageUrl || ""}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.product.slug}`}
                        onClick={closeCart}
                        className="text-sm font-medium leading-tight hover:text-accent transition-colors block truncate"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-muted mt-0.5">
                        {item.color} / US {item.size}
                      </p>
                      <p className="text-sm font-medium mt-1">
                        {formatPrice(item.product.price)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-border rounded-md">
                          <button
                            onClick={async () => {
                              if (isOptimisticItem) return;
                              optimisticUpdateQuantity(
                                item.id,
                                item.quantity - 1
                              );
                              await updateQuantity({
                                itemId: item.id,
                                productId: item.productId,
                                color: item.color,
                                size: item.size,
                                quantity: item.quantity - 1,
                              });
                            }}
                            disabled={isOptimisticItem}
                            className="w-7 h-7 flex items-center justify-center hover:bg-surface-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                          <span className="w-8 text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={async () => {
                              if (isOptimisticItem) return;
                              optimisticUpdateQuantity(
                                item.id,
                                item.quantity + 1
                              );
                              await updateQuantity({
                                itemId: item.id,
                                productId: item.productId,
                                color: item.color,
                                size: item.size,
                                quantity: item.quantity + 1,
                              });
                            }}
                            disabled={isOptimisticItem}
                            className="w-7 h-7 flex items-center justify-center hover:bg-surface-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                        </div>
                        <button
                          onClick={async () => {
                            if (isOptimisticItem) return;
                            optimisticRemoveItem(item.id);
                            await removeFromCart({
                              itemId: item.id,
                              productId: item.productId,
                              color: item.color,
                              size: item.size,
                            });
                          }}
                          disabled={isOptimisticItem}
                          className="text-xs text-muted hover:text-danger transition-colors ml-auto disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          Remove
                        </button>
                      </div>
                      {isOptimisticItem && (
                        <p className="mt-2 text-[11px] text-muted">
                          Syncing cart item...
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Subtotal</span>
              <span className="text-lg font-semibold">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <p className="text-xs text-muted">
              Shipping and taxes calculated at checkout.
            </p>
            <button className="w-full h-12 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg transition-colors active:scale-[0.98]">
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
