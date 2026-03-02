"use client";

import { cn } from "@/lib/utils";

export function SizeSelector({
  sizes,
  selectedSize,
  onSelect,
}: {
  sizes: number[];
  selectedSize: number | null;
  onSelect: (size: number) => void;
}) {
  return (
    <div className="space-y-3">
      <label className="text-xs font-semibold uppercase tracking-wider text-muted">
        Size (US)
      </label>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={cn(
              "w-12 h-10 text-sm font-medium rounded-lg border transition-all active:scale-95",
              selectedSize === size
                ? "border-accent bg-accent/10 text-accent"
                : "border-border hover:border-foreground/30 hover:bg-surface-hover"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
