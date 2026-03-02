import { unstable_cache } from "next/cache";
import { prisma } from "./db";

export const getProducts = unstable_cache(
  async () =>
    prisma.product.findMany({
      include: { colors: true },
      orderBy: { createdAt: "desc" },
    }),
  ["products"],
  { revalidate: 3600, tags: ["products"] },
);

export const getFeaturedProducts = unstable_cache(
  async () =>
    prisma.product.findMany({
      where: { featured: true },
      include: { colors: true },
      take: 8,
    }),
  ["featured-products"],
  { revalidate: 3600, tags: ["products"] },
);

export const getProductBySlug = (slug: string) =>
  unstable_cache(
    async () =>
      prisma.product.findUnique({
        where: { slug },
        include: { colors: true },
      }),
    [`product-${slug}`],
    { revalidate: 3600, tags: ["products", `product-${slug}`] },
  )();

export const getCart = (cartId: string) =>
  unstable_cache(
    async () =>
      prisma.cart.findUnique({
        where: { id: cartId },
        include: {
          items: {
            include: {
              product: { include: { colors: true } },
            },
            orderBy: { id: "asc" },
          },
        },
      }),
    [`cart-${cartId}`],
    { revalidate: false, tags: [`cart-${cartId}`] },
  )();

export const getAllSlugs = unstable_cache(
  async () => prisma.product.findMany({ select: { slug: true } }),
  ["all-slugs"],
  { revalidate: 3600, tags: ["products"] },
);

export const getProductsByCategory = (category: string) =>
  unstable_cache(
    async () =>
      prisma.product.findMany({
        where: { category },
        include: { colors: true },
        orderBy: { createdAt: "desc" },
      }),
    [`products-category-${category}`],
    { revalidate: 3600, tags: ["products"] },
  )();

export const getCategories = unstable_cache(
  async () => {
    const results = await prisma.product.findMany({
      select: { category: true },
      distinct: ["category"],
      orderBy: { category: "asc" },
    });
    return results.map((r: { category: string }) => r.category);
  },
  ["categories"],
  { revalidate: 3600, tags: ["products"] },
);
