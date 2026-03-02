import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { ProductGrid } from "@/components/product-grid";
import { getFeaturedProducts } from "@/lib/queries";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default async function HomePage() {
  const products = await getFeaturedProducts();

  return (
    <>
      <Hero />

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-2">
              Featured
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Editor&apos;s Picks
            </h2>
          </div>
          <Link
            href="/products"
            className="group hidden sm:inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
          >
            View all
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
        </div>

        <ProductGrid>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>

        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover transition-colors"
          >
            View all sneakers
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
          </Link>
        </div>
      </section>

      {/* Tech callout band */}
      <section className="border-y border-border/50 bg-surface/50">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-4">
            How it works
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8">
            Real Database. Instant Feel.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">1.</div>
              <h3 className="text-sm font-semibold">Neon PostgreSQL</h3>
              <p className="text-xs text-muted leading-relaxed">
                Every product is stored in a real serverless PostgreSQL database
                via Prisma 7 ORM.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">2.</div>
              <h3 className="text-sm font-semibold">Edge Caching</h3>
              <p className="text-xs text-muted leading-relaxed">
                unstable_cache serves subsequent reads from cache with zero DB
                hits. Tagged revalidation keeps data fresh.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">3.</div>
              <h3 className="text-sm font-semibold">Optimistic UI</h3>
              <p className="text-xs text-muted leading-relaxed">
                Cart updates appear in &lt;16ms via React 19 useOptimistic.
                Server sync happens in the background.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
