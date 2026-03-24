# Velocity

A high-performance, DB-backed sneaker ecommerce demo built with Next.js 16, Prisma 7, and Neon PostgreSQL — proving that real database reads can feel instant.

## Overview

Static dummy data is always fast — that proves nothing. Velocity demonstrates that **real PostgreSQL queries can feel instant** through aggressive caching, prefetching, and optimistic UI patterns.

**Tech stack:** Next.js 16 App Router · React 19 · Prisma 7 · Neon PostgreSQL · Tailwind CSS v4 · Bun

## How It's Fast

| Technique | Effect |
|---|---|
| `unstable_cache` + tagged revalidation | First request hits DB; all subsequent reads are zero-latency cache hits |
| `generateStaticParams` | All product pages pre-rendered at build time from DB — navigation serves static HTML |
| Hover prefetching on product cards | Route data preloaded on hover; page is in client cache before the click |
| `useOptimistic` for cart | Cart UI updates in <16ms; Server Action syncs to DB in background |
| Cart drawer (no page navigation) | No route transition or layout re-render for cart interactions |
| Server Components by default | Zero client JS for content; smaller bundles, faster TTI |

## Architecture

```
prisma/
  schema.prisma        # Product, ColorVariant, Cart, CartItem models
  seed.ts              # 20-30 sneakers with colors, sizes, Unsplash images
app/
  layout.tsx           # Root layout: fonts, CartProvider, Navbar, CartDrawer
  page.tsx             # Home: Hero + featured products (cached DB query)
  globals.css          # Tailwind v4 dark theme, accent vars, display font
  products/
    page.tsx           # Listing: all products grid (cached DB query)
    [slug]/
      page.tsx         # Detail: single product (generateStaticParams from DB)
components/            # Navbar, CartDrawer, CartProvider, ProductCard, etc.
lib/
  db.ts                # PrismaClient singleton with PrismaPg adapter
  queries.ts           # All cached DB queries (unstable_cache + tags)
  actions/cart.ts      # Server Actions: addToCart, removeFromCart, updateQuantity
  utils.ts             # formatPrice, cn(), getOrCreateCartId
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh)
- A [Neon](https://neon.tech) PostgreSQL database

### Setup

```bash
# Install dependencies
bun install

# Set environment variable
echo 'DATABASE_URL="your-neon-connection-string"' > .env

# Run migrations and seed
bunx prisma migrate dev
bun run seed

# Start dev server
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
bun dev          # Start development server
bun build        # Build for production (pre-renders all product pages from DB)
bun start        # Start production server
bun seed         # Seed database with sample sneakers
```

## Design

Premium dark-theme sneaker brand aesthetic — black/charcoal backgrounds, high-contrast white type, electric blue accent, generous whitespace, and sharp product imagery. CSS-only animations with no animation library in the bundle.

## License

MIT — see [LICENSE](./LICENSE)
