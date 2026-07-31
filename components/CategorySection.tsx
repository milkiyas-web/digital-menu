"use client";

import { useState } from "react";
import {
  Apple,
  ChefHat,
  Coffee,
  Croissant,
  CupSoda,
  GlassWater,
  Pizza,
  Sandwich,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

import { CategoryChip } from "@/components/CategoryChip";
import { categories } from "@/lib/mock-data";

const iconMap = {
  utensils: UtensilsCrossed,
  croissant: Croissant,
  sandwich: Sandwich,
  glass: GlassWater,
  sparkles: Sparkles,
  apple: Apple,
  coffee: Coffee,
  chef: ChefHat,
  pizza: Pizza,
  cup: CupSoda,
} as const;

export function CategorySection() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <section aria-label="Menu categories" className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => {
          const icon = iconMap[category.icon];

          return (
            <CategoryChip
              key={category.id}
              icon={icon}
              label={category.name}
              count={category.count}
              active={selectedCategory === category.id}
              onSelect={() => setSelectedCategory(category.id)}
            />
          );
        })}
      </div>
    </section>
  );
}