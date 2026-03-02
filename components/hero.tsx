import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/5" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        {/* Overline */}
        <p className="text-xs uppercase tracking-[0.3em] text-accent font-medium mb-6 animate-[fade-up_0.6s_ease-out]">
          Performance Sneakers
        </p>

        {/* Main headline */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-6 animate-[fade-up_0.6s_ease-out_0.1s_both]">
          Speed
          <br />
          <span className="font-display italic text-accent">Redefined</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted max-w-lg mx-auto mb-10 leading-relaxed animate-[fade-up_0.6s_ease-out_0.2s_both]">
          Every product page is served from PostgreSQL through Prisma,
          cached at the edge, and pre-rendered at build time. Real data, instant feel.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-[fade-up_0.6s_ease-out_0.3s_both]">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 h-13 px-8 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg transition-all active:scale-[0.97]"
          >
            Shop All Sneakers
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 h-13 px-8 border border-border hover:border-foreground/20 text-sm font-medium rounded-lg transition-all hover:bg-surface"
          >
            Explore Collection
          </Link>
        </div>

        {/* Stats bar */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-sm text-muted animate-[fade-up_0.6s_ease-out_0.4s_both]">
          <div>
            <span className="block text-2xl font-bold text-foreground">24</span>
            DB-backed products
          </div>
          <div className="hidden sm:block w-px h-8 bg-border" />
          <div>
            <span className="block text-2xl font-bold text-foreground">&lt;50ms</span>
            Cached response
          </div>
          <div className="hidden sm:block w-px h-8 bg-border" />
          <div>
            <span className="block text-2xl font-bold text-foreground">0</span>
            Client JS for content
          </div>
        </div>
      </div>
    </section>
  );
}
