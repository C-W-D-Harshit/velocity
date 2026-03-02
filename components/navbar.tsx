import Link from "next/link";
import { CartButton } from "./cart-button";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-30 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 h-16">
        <Link
          href="/"
          className="text-xl font-bold tracking-tighter uppercase"
        >
          Velocity
        </Link>

        <div className="hidden sm:flex items-center gap-8">
          <Link
            href="/products"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            All Sneakers
          </Link>
          <Link
            href="/products?category=Running"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            Running
          </Link>
          <Link
            href="/products?category=Lifestyle"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            Lifestyle
          </Link>
          <Link
            href="/products?category=Training"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            Training
          </Link>
        </div>

        <CartButton />
      </div>
    </nav>
  );
}
