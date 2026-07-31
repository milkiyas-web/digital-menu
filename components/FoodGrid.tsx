import { FoodCard } from "@/components/FoodCard";
import type { FoodItem } from "@/lib/mock-data";

export function FoodGrid({ foods }: { foods: FoodItem[] }) {
  return (
    <section aria-label="Food items" className="pb-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </section>
  );
}