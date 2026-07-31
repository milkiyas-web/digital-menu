"use client";

import { useState } from "react";
import { ChevronDown, Grid2X2, List } from "lucide-react";

export function SortBar() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <section className="rounded-[1.75rem] bg-white/95 p-3 shadow-[0_18px_42px_rgba(214,40,40,0.08)] ring-1 ring-black/5">
      <div className="flex items-center gap-3">
        <div className="grid flex-1 grid-cols-2 rounded-2xl bg-[#f2f2f2] p-1">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center justify-center rounded-[0.95rem] px-4 py-3 transition-all duration-200 ${
              viewMode === "grid"
                ? "bg-gradient-to-r from-[#d62828] to-[#f4a100] text-white shadow-[0_10px_24px_rgba(214,40,40,0.28)]"
                : "text-[#9b9b9b]"
            }`}
          >
            <Grid2X2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={viewMode === "list"}
            onClick={() => setViewMode("list")}
            className={`inline-flex items-center justify-center rounded-[0.95rem] px-4 py-3 transition-all duration-200 ${
              viewMode === "list" ? "bg-white text-[#d62828] shadow-sm" : "text-[#9b9b9b]"
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>

        <label className="relative w-[10.5rem] shrink-0">
          <span className="sr-only">Sort by</span>
          <select
            defaultValue="popular"
            aria-label="Sort by"
            className="w-full appearance-none rounded-2xl border-0 bg-white px-4 py-3 pr-10 text-sm font-semibold text-[#d62828] shadow-[0_10px_24px_rgba(214,40,40,0.08)] ring-1 ring-black/5 outline-none"
          >
            <option value="popular">Sort By</option>
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#d62828]" />
        </label>
      </div>
    </section>
  );
}