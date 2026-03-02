import { cookies } from "next/headers";

export async function getOrCreateCartId(): Promise<string> {
  const cookieStore = await cookies();
  const cartId = cookieStore.get("cart_id")?.value;

  if (cartId) {
    return cartId;
  }

  const newCartId = crypto.randomUUID();
  cookieStore.set("cart_id", newCartId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: "/",
  });

  return newCartId;
}
