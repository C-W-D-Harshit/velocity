"use server";

import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { getOrCreateCartId } from "@/lib/cart-utils";
import type {
  AddToCartInput,
  CartItemMutationInput,
  UpdateQuantityInput,
} from "@/lib/types";

async function ensureCart(cartId: string) {
  const existing = await prisma.cart.findUnique({ where: { id: cartId } });
  if (!existing) {
    await prisma.cart.create({ data: { id: cartId } });
  }
}

async function assertValidSelection(input: AddToCartInput) {
  const product = await prisma.product.findUnique({
    where: { id: input.productId },
    select: {
      id: true,
      sizes: true,
      colors: { select: { name: true } },
    },
  });

  if (!product) {
    throw new Error("Product no longer exists. Please refresh the page.");
  }

  const hasColor = product.colors.some((color) => color.name === input.color);
  const hasSize = product.sizes.includes(input.size);

  if (!hasColor || !hasSize) {
    throw new Error("Invalid product option selected. Please refresh and try again.");
  }
}

function getCartItemMatchers(input: CartItemMutationInput) {
  const matchers: {
    id?: string;
    productId?: string;
    color?: string;
    size?: number;
  }[] = [{ productId: input.productId, color: input.color, size: input.size }];

  if (input.itemId && !input.itemId.startsWith("optimistic-")) {
    matchers.unshift({ id: input.itemId });
  }

  return matchers;
}

export async function addToCart(input: AddToCartInput) {
  const cartId = await getOrCreateCartId();
  await ensureCart(cartId);
  await assertValidSelection(input);

  await prisma.cartItem.upsert({
    where: {
      cartId_productId_color_size: {
        cartId,
        productId: input.productId,
        color: input.color,
        size: input.size,
      },
    },
    update: { quantity: { increment: 1 } },
    create: {
      cartId,
      productId: input.productId,
      color: input.color,
      size: input.size,
      quantity: 1,
    },
  });

  revalidateTag(`cart-${cartId}`, "default");
}

export async function removeFromCart(input: CartItemMutationInput) {
  const cartId = await getOrCreateCartId();
  await prisma.cartItem.deleteMany({
    where: {
      cartId,
      OR: getCartItemMatchers(input),
    },
  });

  revalidateTag(`cart-${cartId}`, "default");
}

export async function updateQuantity(input: UpdateQuantityInput) {
  const cartId = await getOrCreateCartId();
  const { quantity, ...itemInput } = input;

  if (quantity <= 0) {
    await removeFromCart(itemInput);
    return;
  }

  const updated = await prisma.cartItem.updateMany({
    where: {
      cartId,
      OR: getCartItemMatchers(itemInput),
    },
    data: { quantity },
  });

  if (updated.count === 0) {
    await assertValidSelection(itemInput);
    await ensureCart(cartId);
    await prisma.cartItem.upsert({
      where: {
        cartId_productId_color_size: {
          cartId,
          productId: itemInput.productId,
          color: itemInput.color,
          size: itemInput.size,
        },
      },
      update: { quantity },
      create: {
        cartId,
        productId: itemInput.productId,
        color: itemInput.color,
        size: itemInput.size,
        quantity,
      },
    });
  }

  revalidateTag(`cart-${cartId}`, "default");
}
