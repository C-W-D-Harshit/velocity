"use client";

import {
  createContext,
  useContext,
  useOptimistic,
  useCallback,
  type ReactNode,
} from "react";
import type { CartWithItems, CartItemWithProduct } from "@/lib/types";

type CartState = {
  items: CartItemWithProduct[];
};

type OptimisticAction =
  | { type: "ADD_ITEM"; item: CartItemWithProduct }
  | { type: "REMOVE_ITEM"; itemId: string }
  | { type: "UPDATE_QUANTITY"; itemId: string; quantity: number };

type CartContextType = {
  items: CartItemWithProduct[];
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  optimisticAddItem: (item: CartItemWithProduct) => void;
  optimisticRemoveItem: (itemId: string) => void;
  optimisticUpdateQuantity: (itemId: string, quantity: number) => void;
};

const CartContext = createContext<CartContextType | null>(null);

function cartReducer(
  state: CartState,
  action: OptimisticAction
): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingIndex = state.items.findIndex(
        (item) =>
          item.productId === action.item.productId &&
          item.color === action.item.color &&
          item.size === action.item.size
      );
      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
        };
        return { items: newItems };
      }
      return { items: [...state.items, action.item] };
    }
    case "REMOVE_ITEM":
      return {
        items: state.items.filter((item) => item.id !== action.itemId),
      };
    case "UPDATE_QUANTITY": {
      if (action.quantity <= 0) {
        return {
          items: state.items.filter((item) => item.id !== action.itemId),
        };
      }
      return {
        items: state.items.map((item) =>
          item.id === action.itemId
            ? { ...item, quantity: action.quantity }
            : item
        ),
      };
    }
  }
}

export function CartProvider({
  children,
  initialCart,
}: {
  children: ReactNode;
  initialCart: CartWithItems | null;
}) {
  const [optimisticState, addOptimisticAction] = useOptimistic(
    { items: initialCart?.items ?? [] } as CartState,
    cartReducer
  );

  const [isOpen, setIsOpen] = useOptimistic(false, (_, next: boolean) => next);

  const openCart = useCallback(() => setIsOpen(true), [setIsOpen]);
  const closeCart = useCallback(() => setIsOpen(false), [setIsOpen]);
  const toggleCart = useCallback(
    () => setIsOpen(!isOpen),
    [setIsOpen, isOpen]
  );

  const optimisticAddItem = useCallback(
    (item: CartItemWithProduct) =>
      addOptimisticAction({ type: "ADD_ITEM", item }),
    [addOptimisticAction]
  );

  const optimisticRemoveItem = useCallback(
    (itemId: string) =>
      addOptimisticAction({ type: "REMOVE_ITEM", itemId }),
    [addOptimisticAction]
  );

  const optimisticUpdateQuantity = useCallback(
    (itemId: string, quantity: number) =>
      addOptimisticAction({ type: "UPDATE_QUANTITY", itemId, quantity }),
    [addOptimisticAction]
  );

  const totalItems = optimisticState.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const totalPrice = optimisticState.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items: optimisticState.items,
        totalItems,
        totalPrice,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        optimisticAddItem,
        optimisticRemoveItem,
        optimisticUpdateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
