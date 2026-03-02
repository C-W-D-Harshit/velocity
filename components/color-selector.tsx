"use client";

import { cn } from "@/lib/utils";
import type { ColorVariant } from "@/app/generated/prisma/client";

export function ColorSelector({
  colors,
  selectedColor,
  onSelect,
}: {
  colors: ColorVariant[];
  selectedColor: string | null;
  onSelect: (colorName: string) => void;
}) {
  return (
    <div className="space-y-3">
      <label className="text-xs font-semibold uppercase tracking-wider text-muted">
        Color &mdash;{" "}
        <span className="normal-case tracking-normal text-foreground">
          {selectedColor || colors[0]?.name}
        </span>
      </label>
      <div className="flex flex-wrap gap-2.5">
        {colors.map((color) => (
          <button
            key={color.id}
            onClick={() => onSelect(color.name)}
            className={cn(
              "w-9 h-9 rounded-full border-2 transition-all active:scale-90",
              (selectedColor || colors[0]?.name) === color.name
                ? "border-accent ring-2 ring-accent/30 scale-110"
                : "border-border hover:border-foreground/30"
            )}
            style={{ backgroundColor: color.value }}
            title={color.name}
            aria-label={`Select ${color.name} color`}
          />
        ))}
      </div>
    </div>
  );
}
