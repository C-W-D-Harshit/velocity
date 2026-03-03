import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/50 mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-bold tracking-tighter uppercase mb-4">
              Velocity
            </h3>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Premium performance sneakers. Engineered for speed, designed for
              style. Every pair backed by real database reads that feel instant.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4">
              Shop
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/products" className="hover:text-foreground transition-colors">
                  All Sneakers
                </Link>
              </li>
              <li>
                <Link href="/products?category=Running" className="hover:text-foreground transition-colors">
                  Running
                </Link>
              </li>
              <li>
                <Link href="/products?category=Lifestyle" className="hover:text-foreground transition-colors">
                  Lifestyle
                </Link>
              </li>
              <li>
                <Link href="/products?category=Training" className="hover:text-foreground transition-colors">
                  Training
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4">
              Demo
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>Neon PostgreSQL</li>
              <li>Prisma 7 ORM</li>
              <li>Next.js 16 App Router</li>
              <li>React 19 + useOptimistic</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-border/50 text-xs text-muted">
          &copy; {new Date().getFullYear()} Velocity. A Next.js performance demo.
        </div>
      </div>
    </footer>
  );
}
