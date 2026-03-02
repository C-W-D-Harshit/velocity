---
name: Velocity Sneaker Demo
overview: Build a high-performance DB-backed ecommerce site for "Velocity" sneakers using Next.js 16 App Router, Prisma 7 + Neon PostgreSQL, aggressive caching (unstable_cache + revalidateTag), Server Components, optimistic UI, and prefetching -- proving that even real database reads can feel instant.
todos:
  - id: setup-deps
    content: Install lucide-react. Update next.config.ts (image remotePatterns for Unsplash). Update globals.css with dark theme + accent palette + display font.
    status: pending
  - id: prisma-schema
    content: "Define Prisma schema: Product, ColorVariant, CartItem, Cart models with relations. Run prisma migrate dev to create tables."
    status: pending
  - id: prisma-client-singleton
    content: Create lib/db.ts -- PrismaClient singleton with PrismaPg adapter. Create lib/types.ts for shared TypeScript types derived from Prisma.
    status: pending
  - id: seed-script
    content: Create prisma/seed.ts with 20-30 sneakers (realistic names, prices, 2-4 color variants, sizes, Unsplash image URLs). Wire up bun seed command.
    status: pending
  - id: cached-queries
    content: Create lib/queries.ts -- all DB reads wrapped in unstable_cache with tags (products, product-{slug}, cart-{id}). React.cache() for per-request dedup.
    status: pending
  - id: server-actions
    content: Create lib/actions/cart.ts -- real Server Actions that write to DB (addToCart, removeFromCart, updateQuantity) and call revalidateTag for the affected cart.
    status: pending
  - id: lib-utils
    content: Create lib/utils.ts (formatPrice, cn helper, getOrCreateCartId cookie helper).
    status: pending
  - id: layout-navbar-footer
    content: Build root layout.tsx with CartProvider wrapper, Navbar (server), Footer (server), and CartDrawer (client) -- persistent across all routes.
    status: pending
  - id: cart-system
    content: Build cart-provider.tsx (React Context + useOptimistic, initialized from server-fetched cart), cart-button.tsx (icon + badge), cart-drawer.tsx (slide-over drawer with quantity controls and remove).
    status: pending
  - id: home-page
    content: Build home page with Hero section (full-bleed, premium brand statement) and featured products grid (DB query, cached).
    status: pending
  - id: product-listing
    content: Build /products page with full product grid (all products from DB, cached), ProductCard with HoverPrefetchLink pattern.
    status: pending
  - id: product-detail
    content: Build /products/[slug] page with generateStaticParams (queries DB at build time), ProductImage, SizeSelector, ColorSelector, AddToCartButton.
    status: pending
  - id: polish-animations
    content: Add CSS transitions for hover states, cart drawer slide, button press feedback, and subtle entrance animations. Final visual polish pass.
    status: pending
isProject: false
---

# Velocity -- DB-Backed Instant-Feel Sneaker Ecommerce Demo

## Current State

Fresh Next.js 16.1.6 project with React 19.2.3, Tailwind CSS v4, Bun, and Prisma 7 configured with `@prisma/adapter-pg` pointing at Neon PostgreSQL. No models, pages, or components yet.

## Why DB-Backed Matters

Static dummy data is always fast -- that proves nothing. This demo proves that **real PostgreSQL queries via Prisma can feel instant** through proper caching, prefetching, and optimistic UI. The performance story is:

1. **First request**: DB query fires, result is cached via `unstable_cache`
2. **Subsequent requests**: Served from cache (zero DB hit)
3. **Mutations (cart)**: `revalidateTag` invalidates only the affected cache entries
4. **Navigation**: Pages pre-rendered via `generateStaticParams` at build time (DB queried once during build)

## Design Direction

Premium, dark-theme sneaker brand. Black/charcoal backgrounds, high-contrast white type, a bold accent color (electric blue), generous whitespace, sharp product imagery. Geist Sans for body, a display font (e.g. Instrument Serif via `next/font/google`) for headlines. CSS-only animations.

While doing design invoke frontend-design skills.

## Architecture

```mermaid
graph TD
    subgraph dataLayer ["Data Layer"]
        NeonDB["Neon PostgreSQL"]
        Prisma["Prisma 7 Client"]
        Cache["unstable_cache + tags"]
    end

    subgraph rootLayout ["Root Layout (Server)"]
        Navbar["Navbar (Server)"]
        CartDrawer["CartDrawer (Client)"]
        CartProvider["CartProvider (Client Context + useOptimistic)"]
        Children["Page Content"]
    end

    subgraph pages ["Pages (Server Components)"]
        HomePage["/ Home"]
        ProductsPage["/products Listing"]
        ProductDetailPage["/products/slug Detail"]
    end

    subgraph serverActions ["Server Actions"]
        AddToCartAction["addToCart"]
        RemoveAction["removeFromCart"]
        UpdateQtyAction["updateQuantity"]
    end

    NeonDB --> Prisma
    Prisma --> Cache
    Cache --> pages
    Children --> pages
    CartProvider --> CartDrawer
    serverActions -->|"revalidateTag"| Cache
    serverActions --> Prisma
```

### Why each decision improves perceived performance

- **DB + `unstable_cache`**: First hit queries Neon, then all subsequent reads are served from Next.js cache with zero latency. Tagged revalidation means cache is always fresh after mutations.
- `**generateStaticParams**`: Queries DB at build time, pre-renders all product pages. Navigation serves static HTML -- no server round-trip.
- `**HoverPrefetchLink` on product cards: Route data preloaded on hover. By click time, the page is already in the client cache.
- `**useOptimistic` for cart: UI updates in <16ms. Server Action syncs to DB in background. User never waits.
- **Cart drawer (no page nav)**: No route transition, no layout re-render for cart interactions.
- **Root layout persists navbar/cart**: These components never unmount during navigation. Stable chrome, zero flicker.
- **Server Components by default**: Zero client JS for content. Smaller bundles, faster TTI.
- **CSS-only animations**: No animation library in bundle. GPU-accelerated transforms only.
- **Cookie-based cart ID**: No auth required. Cart persists across sessions without user accounts.

## Database Schema (Prisma)

```prisma
model Product {
  id          String         @id @default(cuid())
  slug        String         @unique
  name        String
  tagline     String
  description String
  price       Float
  category    String
  featured    Boolean        @default(false)
  sizes       Int[]
  colors      ColorVariant[]
  cartItems   CartItem[]
  createdAt   DateTime       @default(now())
}

model ColorVariant {
  id        String  @id @default(cuid())
  name      String
  value     String
  imageUrl  String
  productId String
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
}

model Cart {
  id        String     @id @default(cuid())
  items     CartItem[]
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt
}

model CartItem {
  id        String  @id @default(cuid())
  cartId    String
  cart      Cart    @relation(fields: [cartId], references: [id], onDelete: Cascade)
  productId String
  product   Product @relation(fields: [productId], references: [id])
  color     String
  size      Int
  quantity  Int     @default(1)
  @@unique([cartId, productId, color, size])
}
```

## Folder Structure

```
prisma/
  schema.prisma               -- Product, ColorVariant, Cart, CartItem models
  seed.ts                     -- Seed 20-30 sneakers with colors/sizes/images
app/
  layout.tsx                  -- Root layout: fonts, CartProvider, Navbar, CartDrawer
  page.tsx                    -- Home: Hero + featured products (cached DB query)
  globals.css                 -- Tailwind v4 dark theme, accent vars, display font
  products/
    page.tsx                  -- Listing: all products grid (cached DB query)
    [slug]/
      page.tsx                -- Detail: single product (generateStaticParams from DB)
components/
  navbar.tsx                  -- (Server) persistent nav
  cart-button.tsx             -- (Client) cart icon + count badge
  cart-drawer.tsx             -- (Client) slide-over panel
  cart-provider.tsx           -- (Client) Context + useOptimistic
  hero.tsx                    -- (Server) home hero
  product-card.tsx            -- (Client) HoverPrefetchLink card
  product-grid.tsx            -- (Server) grid layout wrapper
  add-to-cart-button.tsx      -- (Client) optimistic add-to-cart
  size-selector.tsx           -- (Client) size pill picker
  color-selector.tsx          -- (Client) color swatch picker
  product-image.tsx           -- (Client) image swaps on color select
  footer.tsx                  -- (Server) minimal footer
lib/
  db.ts                       -- PrismaClient singleton with PrismaPg adapter
  types.ts                    -- Shared TS types (derived from Prisma, plus CartAction etc.)
  queries.ts                  -- All cached DB queries (unstable_cache + tags)
  utils.ts                    -- formatPrice, cn(), getOrCreateCartId
  actions/
    cart.ts                   -- Server Actions: addToCart, removeFromCart, updateQuantity
```

## Key Implementation Details

### 1. Prisma Client Singleton (`lib/db.ts`)

```typescript
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/app/generated/prisma";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
```

### 2. Cached DB Queries (`lib/queries.ts`)

```typescript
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
          items: { include: { product: { include: { colors: true } } } },
        },
      }),
    [`cart-${cartId}`],
    { revalidate: 0, tags: [`cart-${cartId}`] },
  )();
```

Cache tags enable surgical invalidation: mutating a cart only busts that specific cart's cache, not the whole product catalog.

### 3. Product Pages -- Static from DB at Build Time

```typescript
export async function generateStaticParams() {
  const products = await prisma.product.findMany({ select: { slug: true } });
  return products.map((p) => ({ slug: p.slug }));
}
```

All 20-30 product pages are pre-rendered during `next build`. The DB is queried **once** at build time, then every navigation serves static HTML.

### 4. Cart Server Actions (`lib/actions/cart.ts`)

```typescript
"use server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";

export async function addToCart(cartId: string, data: AddToCartInput) {
  await prisma.cartItem.upsert({
    where: {
      cartId_productId_color_size: {
        cartId,
        productId: data.productId,
        color: data.color,
        size: data.size,
      },
    },
    update: { quantity: { increment: 1 } },
    create: {
      cartId,
      productId: data.productId,
      color: data.color,
      size: data.size,
      quantity: 1,
    },
  });
  revalidateTag(`cart-${cartId}`);
}
```

The `revalidateTag` call ensures the next server-side cart read gets fresh data, while the client already shows the optimistic update.

### 5. Cookie-Based Cart Identity

`lib/utils.ts` provides `getOrCreateCartId()` which reads/sets a `cart_id` cookie. No auth needed. On first add-to-cart, a Cart row is lazily created in the DB.

### 6. HoverPrefetchLink on Product Cards

Same Next.js pattern as before -- `prefetch={false}` by default, switches to `null` on mouse enter. Since product pages are statically generated, the prefetch loads the pre-built HTML from the edge.

## Dependencies

- `lucide-react` -- icons (tree-shakable, ~5KB per icon used)
- Everything else already installed (Prisma 7, @prisma/adapter-pg, pg, Next.js 16, React 19, Tailwind v4)

Install: `bun add lucide-react`

## Performance Checklist

- All product pages statically generated from DB at build time (`generateStaticParams`)
- All read queries wrapped in `unstable_cache` with tagged revalidation
- Hover-based prefetching on product cards
- Root layout persists across navigation (navbar, cart never re-mount)
- Cart updates are optimistic (`useOptimistic`) with DB sync in background
- Cart drawer opens without route navigation
- Server Components for all non-interactive content
- Client Components scoped to minimal interactive islands
- CSS-only transitions (no animation library)
- `next/image` with priority loading for above-fold images
- Cookie-based cart ID (no auth overhead)
- Prisma Client singleton (no connection churn in dev)
