import { FoodCard } from "@/components/FoodCard";
import type { MenuItemDTO } from "@/types/api";

export function FoodGrid({ foods }: { foods: MenuItemDTO[] }) {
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