"use server";

import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { getOrCreateCartId } from "@/lib/cart-utils";
import type { AddToCartInput } from "@/lib/types";

async function ensureCart(cartId: string) {
  const existing = await prisma.cart.findUnique({ where: { id: cartId } });
  if (!existing) {
    await prisma.cart.create({ data: { id: cartId } });
  }
}

export async function addToCart(input: AddToCartInput) {
  const cartId = await getOrCreateCartId();
  await ensureCart(cartId);

  // Verify the product still exists before upserting
  const product = await prisma.product.findUnique({
    where: { id: input.productId },
  });

  if (!product) {
    throw new Error("Product no longer exists. Please refresh the page.");
  }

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

export async function removeFromCart(itemId: string) {
  const cartId = await getOrCreateCartId();

  try {
    await prisma.cartItem.delete({
      where: { id: itemId },
    });
  } catch {
    // Item already deleted or doesn't exist -- that's fine
  }

  revalidateTag(`cart-${cartId}`, "default");
}

export async function updateQuantity(itemId: string, quantity: number) {
  const cartId = await getOrCreateCartId();

  try {
    if (quantity <= 0) {
      await prisma.cartItem.delete({ where: { id: itemId } });
    } else {
      await prisma.cartItem.update({
        where: { id: itemId },
        data: { quantity },
      });
    }
  } catch {
    // Item no longer exists -- silently clean up
  }

  revalidateTag(`cart-${cartId}`, "default");
}
