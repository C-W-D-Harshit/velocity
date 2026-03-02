import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ProductGrid } from "@/components/product-grid";
import { getProducts, getProductsByCategory, getCategories } from "@/lib/queries";
import type { ProductWithColors } from "@/lib/types";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [products, categories] = await Promise.all([
    category ? getProductsByCategory(category) : getProducts(),
    getCategories(),
  ]) as [ProductWithColors[], string[]];

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-2">
          Collection
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          {category || "All Sneakers"}
        </h1>
        <p className="text-sm text-muted mt-2">
          {products.length} style{products.length !== 1 ? "s" : ""} &mdash; all served from PostgreSQL, cached at the edge.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/products"
          className={`px-4 py-2 text-xs font-medium rounded-full border transition-all ${
            !category
              ? "bg-accent text-white border-accent"
              : "border-border text-muted hover:text-foreground hover:border-foreground/30"
          }`}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/products?category=${encodeURIComponent(cat)}`}
            className={`px-4 py-2 text-xs font-medium rounded-full border transition-all ${
              category === cat
                ? "bg-accent text-white border-accent"
                : "border-border text-muted hover:text-foreground hover:border-foreground/30"
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      {products.length > 0 ? (
        <ProductGrid>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      ) : (
        <div className="text-center py-20 text-muted">
          <p className="text-lg font-medium mb-2">No products found</p>
          <p className="text-sm">
            Try a different category or{" "}
            <Link href="/products" className="text-accent hover:text-accent-hover transition-colors">
              view all sneakers
            </Link>
            .
          </p>
        </div>
      )}
    </section>
  );
}
