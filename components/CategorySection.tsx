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
// import { categoryIconMap } from "@/lib/icon-map";



import { CategoryChip } from "@/components/CategoryChip";
import { getCategories } from "@/lib/api/categories";

//import { categories } from "@/lib/mock-data";
const categories = await getCategories(); // Fetch categories from the API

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
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  return (
    <section aria-label="Menu categories" className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => {
          // const icon = iconMap[category.icon];
          const icon = category.icon ? iconMap[category.icon] : UtensilsCrossed;
          console.log(`Rendering category: ${category.name} with icon: ${category.icon}`);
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