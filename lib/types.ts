import type { Product, ColorVariant, Cart, CartItem } from "@/app/generated/prisma/client";

export type ProductWithColors = Product & {
  colors: ColorVariant[];
};

export type CartItemWithProduct = CartItem & {
  product: ProductWithColors;
};

export type CartWithItems = Cart & {
  items: CartItemWithProduct[];
};

export type AddToCartInput = {
  productId: string;
  color: string;
  size: number;
};

export type CartItemMutationInput = AddToCartInput & {
  itemId?: string;
};

export type UpdateQuantityInput = CartItemMutationInput & {
  quantity: number;
};

export type CartAction =
  | { type: "ADD_ITEM"; item: CartItemWithProduct }
  | { type: "REMOVE_ITEM"; itemId: string }
  | { type: "UPDATE_QUANTITY"; itemId: string; quantity: number }
  | { type: "SET_CART"; cart: CartWithItems | null };
